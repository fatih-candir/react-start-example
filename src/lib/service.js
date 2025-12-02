import axios from "axios";

const baseUrl = "https://jsonplaceholder.typicode.com";
const getData = async (userId) => {
  try {
    const { data: user } = await axios(`${baseUrl}/users/${userId}`);
    const { data: post } = await axios(`${baseUrl}/posts?userId=${userId}`);

    return { ...user, posts: post };
  } catch (error) {
    return error;
    // console.log("Oluşan Hata: ", error);
  }
};

export default getData;
