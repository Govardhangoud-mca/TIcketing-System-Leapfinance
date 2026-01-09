interface CommentBoxProps {
  author: string;
  content: string;
}

export default function CommentBox({ author, content }: CommentBoxProps) {
  return (
    <div
      className="
        relative
        p-4
        rounded-xl
        bg-white/5
        border
        border-white/10
        backdrop-blur-md
        shadow-md
        transition-all
        duration-300
        hover:shadow-lg
        hover:border-purple-500/30
        hover:bg-white/10
      "
    >
      {/* Gradient accent line */}
      <span className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-gradient-to-b from-indigo-500 to-purple-600" />

      <div className="pl-3">
        <p className="text-sm text-purple-400 font-semibold mb-1">
          {author}
        </p>
        <p className="text-slate-300 text-sm leading-relaxed">
          {content}
        </p>
      </div>
    </div>
  );
}
