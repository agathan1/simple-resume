import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

// type dataProps = {
//   endPoint?: string;
// };

const fetchData = async () => {
  const response = await axios.get(`${import.meta.env.VITE_API}/projects`);
  console.log("response", response);
  return response.data;
};

export const useGetData = () => {
  const { isPending, error, data } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchData,
    refetchOnWindowFocus: false,
  });
  if (error instanceof AxiosError) { // check if error is instance of AxiosError
    return {
      error: {
        status: error?.status,
        message: error.message,
      },
    };
  }

  return {
    isPending,
    error,
    data,
  };
};
