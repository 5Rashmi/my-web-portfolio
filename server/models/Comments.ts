import mongoose, { Model } from "mongoose";

interface IComment extends Document {
  message: string;
  name?: string;
  userId?: string;
  createdAt: Date;
}

const commentSchema = new mongoose.Schema<IComment>({
  message: { type: String, required: true },
  name: { type: String },
  userId: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const Comment: Model<IComment> = mongoose.models.Comment || mongoose.model<IComment>("Comment", commentSchema);
export default Comment;
