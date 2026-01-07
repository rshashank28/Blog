import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    userId: { 
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    content: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        unique: true,
      },
    ],

    likeCount: { 
      type: Number, 
      default: 0,
    },

    comments : [ 
      { 
        userId: { 
           type: mongoose.Schema.Types.ObjectId, 
           ref: "User",
        }, 
        comment: { 
           type: String, 
           required: true,
        }
      }
    ]
  },
  { timestamps: true }
);

export const blog = mongoose.model("Blog", blogSchema);
