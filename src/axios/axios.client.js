import axios from "axios";

const get = async (url) => {
  const response = await axios.get(url, {
    headers: {
      Accept: "application/json", //cho phía kkphim biết kiểu dữ liệu mà mình muốn nhận là json
      "Accept-Encoding": "identity", // sẽ thông báo phía kkphim rằng mình chỉ muốn nhận dữ liệu nguyên bảng ko nén
    },
  });
  return response.data;
};

export default { get };
