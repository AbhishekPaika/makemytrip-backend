import express from "express";
import Content from "../models/Content.js";
const router = express.Router();

router.get("/content", async (req, res, next) => {
  try {
    let data = await Content.findOne();

    if (!data) {
      data = await Content.create({
        hero: {
          title: "Welcome",
          subTitle: "Your journey starts here",
          image: "https://picsum.photos/1200/800",
        },
        about: {
          title: "About Us",
          description: "Simple MERN landing page.",
        },
        offers: [
          { title: "Offer 1", description: "Description 1" },
          { title: "Offer 2", description: "Description 2" },
          { title: "Offer 3", description: "Description 3" },
        ],
      });
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.delete("/content/:id", async (req, res, next) => {
  try {
    await Content.updateOne({}, { $pull: { offers: { _id: req.params.id } } });
    res.send();
  } catch (error) {
    next(error);
  }
});

router.put("/content/offers", async (req, res, next) => {
  try {
    // 👇 if req.body is not an array, wrap it in an array
    const offers = Array.isArray(req.body) ? req.body : [req.body];

    const data = await Content.updateOne(
      {},
      { $push: { offers: { $each: offers } } }, // 👈 always use $each
    );

    // fetch the updated document after the update
    const updatedContent = await Content.findOne();
    res.status(200).json(updatedContent.offers); // 👈 returns updated offers array
  } catch (error) {
    next(error);
  }
});
export default router;
