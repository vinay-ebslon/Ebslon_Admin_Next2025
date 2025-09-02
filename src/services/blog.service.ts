import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { url } from "./url.service";

export const addBlog = async (data: any) => {
  return axios.post(`${url}/blog/`, data);
};

export const useAddBlog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["useGetAllBlog"] });
    },
  });
};

export const deleteBlog = async (id: any) => {
  return axios.delete(`${url}/blog/deleteById/${id}`);
};

export const useDeleteBlog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["useGetAllBlog"] });
    },
  });
};

export const updateBlog = async ({ id, obj }: { id: any; obj: any }) => {
  const response = await axios.patch(`${url}/blog/updateById/${id}`, obj);
  return response.data;
};

export const useUpdateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateBlog,
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["useGetAllBlog"] });
      queryClient.invalidateQueries({ queryKey: ["useGetBlogById", id] });
    },
  });
};

export const getBlogById = async (id: any) => {
  return axios.get(`${url}/blog/getById/${id}`);
};

export const useGetBlogById = (id: any) => {
  return useQuery({
    queryKey: ["useGetBlogById", id],
    queryFn: () => getBlogById(id).then((res) => res.data),
    enabled: !!id, // Only run query if id exists
  });
};

export const getAllBlog = async () => {
  return axios.get(`${url}/blog/`).then((res) => res.data);
};

export const useGetAllBlog = () => {
  return useQuery({
    queryKey: ["useGetAllBlog"],
    queryFn: getAllBlog,
    initialData: {
      data: [],
      total: 0,
      message: "",
    },
  });
};
