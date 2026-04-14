import mongoose from "mongoose";

const offerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
});

const ContentSchema = new mongoose.Schema({
  hero: { title: { type: String, required: true }, subTitle: { type: String, required: true }, image: { type: String, required: true } },
  about: { title: { type: String, required: true }, description: { type: String, required: true } },
  offers: [offerSchema],
});

const Content = mongoose.model("Content", ContentSchema);

export default Content;
