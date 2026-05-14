const express = require("express");

const router = express.Router();

const Post = require("../models/Post");


// CREATE POST
router.post("/", async (req, res) => {

    try {

        const newPost = new Post(req.body);

        const savedPost = await newPost.save();

        res.json(savedPost);

    } catch (error) {

        res.status(500).json(error);

    }

});


// GET ALL POSTS
router.get("/", async (req, res) => {

    try {

        const posts = await Post.find().sort({ createdAt: -1 });

        res.json(posts);

    } catch (error) {

        res.status(500).json(error);

    }

});


// UPDATE POST
router.put("/:id", async (req, res) => {

    try {

        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedPost);

    } catch (error) {

        res.status(500).json(error);

    }

});


// DELETE POST
router.delete("/:id", async (req, res) => {

    try {

        await Post.findByIdAndDelete(req.params.id);

        res.json({
            message: "Post deleted"
        });

    } catch (error) {

        res.status(500).json(error);

    }

});

module.exports = router;