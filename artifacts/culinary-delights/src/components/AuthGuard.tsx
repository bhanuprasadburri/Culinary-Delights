import { Link } from "wouter";
import { X, LogIn, UserPlus, UtensilsCrossed } from "lucide-react";

interface Props {
  onClose: () => void;
  message?: string;
}

export default function AuthGuard({ onClose, message }: Props) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>

        <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <UtensilsCrossed className="w-8 h-8 text-amber-500" />
        </div>

        <h3 className="text-xl font-extrabold text-[#1a2530] mb-2">
          Login Required
        </h3>
        <p className="text-gray-500 text-sm mb-6 leading-relaxed">
          {message || "Please login or create an account to continue."}
        </p>

        <div className="flex flex-col gap-3">
          <Link
            to="/login"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#1a2530] hover:bg-black text-white font-bold rounded-full transition-all"
          >
            <LogIn className="w-4 h-4" /> Login to Your Account
          </Link>
          <Link
            to="/signup"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full py-3.5 border-2 border-amber-400 text-amber-600 hover:bg-amber-400 hover:text-[#1a2530] font-bold rounded-full transition-all"
          >
            <UserPlus className="w-4 h-4" /> Create New Account
          </Link>
        </div>

        <p className="text-xs text-gray-400 mt-4">
          Join thousands of happy food lovers today!
        </p>
      </div>
    </div>
  );
}
