import axios from "axios";

const BASE_URL = import.meta.env.VITE_GUARDIAN_BASE_URL;
const API_KEY = import.meta.env.VITE_GUARDIAN_API_KEY;

export const getNews = async (query = "", page_number = 2, page_size = 10, section = "") => {
  try {
    const response = await axios.get(`${BASE_URL}search`, {
      params: {
        "api-key": API_KEY,
        q: query || undefined,
        "show-fields": "headline,trailText,thumbnail,byline",
        "order-by": "newest",
        "page-size": page_size,
        page: page_number,
        section: section || undefined,
      },
    });

    const { results, pages } = response.data.response;
    return { results, pages };
  } catch (err) {
    console.error(err.response?.data || err);
    return { results: [], pages: 0 };
  }
};