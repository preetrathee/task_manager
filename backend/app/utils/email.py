from __future__ import annotations

import base64
from email.message import EmailMessage
from typing import Iterable, Optional

import anyio
from pathlib import Path

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

from app.core.config import get_settings

GMAIL_SCOPES = ["https://mail.google.com/"]


def _load_credentials() -> Credentials:
    settings = get_settings()
    if not settings.gmail_credentials_path:
        raise RuntimeError("GMAIL_CREDENTIALS_PATH not configured")

    path = Path(settings.gmail_credentials_path)
    if not path.is_absolute():
        candidate_paths = [
            Path.cwd() / path,
            Path.cwd().parent / path,
            Path(__file__).resolve().parents[2] / path,
        ]
        for candidate in candidate_paths:
            if candidate.exists():
                path = candidate
                break

    creds = Credentials.from_authorized_user_file(path, scopes=GMAIL_SCOPES)
    if creds.expired and creds.refresh_token:
        creds.refresh(Request())
    if not creds.token:
        raise RuntimeError("Gmail access token not available")
    return creds


def _build_message(
    subject: str,
    body: str,
    sender: str,
    recipients: Iterable[str],
    cc: Optional[Iterable[str]] = None,
) -> EmailMessage:
    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = sender
    message["To"] = ", ".join(recipients)
    if cc:
        message["Cc"] = ", ".join(cc)
    message.set_content(body)
    return message


def _send_email_sync(subject: str, body: str, recipients: Iterable[str], cc: Optional[Iterable[str]] = None) -> None:
    settings = get_settings()
    sender = settings.gmail_sender
    if not sender:
        raise RuntimeError("GMAIL_SENDER not configured")

    creds = _load_credentials()
    message = _build_message(subject, body, sender, recipients, cc=cc)
    raw = base64.urlsafe_b64encode(message.as_bytes()).decode()

    service = build("gmail", "v1", credentials=creds, cache_discovery=False)
    service.users().messages().send(userId="me", body={"raw": raw}).execute()


async def send_email(subject: str, body: str, recipients: Iterable[str], cc: Optional[Iterable[str]] = None) -> None:
    if not recipients:
        return
    await anyio.to_thread.run_sync(_send_email_sync, subject, body, recipients, cc)


def format_issue_notification(
    issue_key: str,
    title: str,
    status: str,
    action: str,
    description: str | None = None,
    assignee_email: str | None = None,
    reporter_email: str | None = None,
) -> tuple[str, str]:
    settings = get_settings()
    subject = f"[{issue_key}] {action}: {title}"
    body_lines = [
        f"Issue: {issue_key}",
        f"Title: {title}",
        f"Status: {status}",
    ]
    if assignee_email:
        body_lines.append(f"Assignee: {assignee_email}")
    if reporter_email:
        body_lines.append(f"Reporter: {reporter_email}")
    if description:
        body_lines.append("")
        body_lines.append("Description:")
        body_lines.append(description)
    body_lines.append("")
    body_lines.append(f"Open in ProofHub: {settings.frontend_url}/issues")
    body = "\n".join(body_lines)
    return subject, body
