import { CommentDto } from "../api/comments";

const formatDate = (value: string) => new Date(value).toLocaleString();

export const CommentList = ({ comments }: { comments: CommentDto[] }) => (
  <div className="space-y-4">
    {comments.map((comment) => (
      <div key={comment.id ?? comment._id} className="rounded-2xl border border-ink-100 bg-white/80 p-4">
        <div className="flex items-center justify-between text-xs text-ink-400">
          <span>{comment.author_id}</span>
          <span>{formatDate(comment.created_at)}</span>
        </div>
        <p className="mt-2 whitespace-pre-wrap text-sm text-ink-700">{comment.body}</p>
      </div>
    ))}
  </div>
);
