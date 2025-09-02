import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { url } from "./url.service";

export const addBlogCategory = async (data: any) => {
  return axios.post(`${url}/blogcategory/`, data);
};

export const useAddBlogCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addBlogCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogcategories"] });
    },
  });
};

export const getAllBlogCategory = async () => {
  return axios.get(`${url}/blogcategory/getAllData/`);
};

export const useGetAllBlogCategory = () => {
  return useQuery({
    queryKey: ["blogcategories"],
    queryFn: getAllBlogCategory,
    staleTime: Infinity,
  });
};

export const deleteBlogCategory = async (id: any) => {
  return axios.delete(`${url}/blogcategory/deleteById/${id}`);
};

export const useDeleteBlogCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteBlogCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogcategories"] });
    },
  });
};
