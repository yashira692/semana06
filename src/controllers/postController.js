import postService from "../services/postService.js";
import userRepository from "../repositories/userRepository.js";

class PostController {
  async getAll(req, res) {
    try {
      const posts = await postService.getPosts();
      res.render("posts", { posts });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async formCreate(req, res) {
    try {
      const users = await userRepository.findAll();
      res.render("post-form", { post: null, users });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      await postService.createPost({
        title: req.body.title,
        content: req.body.content,
        user: req.body.user,
        hashtags: req.body.hashtags
          ? req.body.hashtags.split(",").map((h) => h.trim())
          : [],
        imageUrl: req.body.imageUrl,
      });

      res.redirect("/posts");
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async formEdit(req, res) {
    try {
      const post = await postService.getPostById(req.params.id);
      const users = await userRepository.findAll();
      res.render("post-form", { post, users });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      await postService.updatePost(req.params.id, {
        title: req.body.title,
        content: req.body.content,
        user: req.body.user,
        hashtags: req.body.hashtags
          ? req.body.hashtags.split(",").map((h) => h.trim())
          : [],
        imageUrl: req.body.imageUrl,
      });

      res.redirect("/posts");
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      await postService.deletePost(req.params.id);
      res.redirect("/posts");
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new PostController();