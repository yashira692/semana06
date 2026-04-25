import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
  async createPost(postData) {
    const user = await userRepository.findById(postData.user);
    if (!user) throw new Error("Usuario no encontrado");

    return await postRepository.create(postData);
  }

  async getPosts() {
    return await postRepository.findAll();
  }

  async getPostById(id) {
    return await postRepository.findById(id);
  }

  async updatePost(id, postData) {
    return await postRepository.update(id, postData);
  }

  async deletePost(id) {
    return await postRepository.delete(id);
  }
}

export default new PostService();