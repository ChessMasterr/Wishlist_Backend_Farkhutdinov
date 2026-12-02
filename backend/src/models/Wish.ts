import mongoose, { Document, Schema } from "mongoose"; 

export const DEFAULT_WISH_IMAGE = "https://placehold.co/600x400?text=No+Image";

export interface IWish  extends Document {
    imageURL? : string;
    caption: string;
    description: string;
    wishURL : string;
    price : number;
    authorId : mongoose.Types.ObjectId;
}

const WishSchema = new Schema<IWish>({

  imageURL : { type: String, default: DEFAULT_WISH_IMAGE },
  caption: { type: String, required: true },
  description: { type: String, required: true },
  wishURL : { type: String, required: true },
  price : { type: Number, required: true },
  authorId :{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  }
})



export default mongoose.model("Wish", WishSchema);