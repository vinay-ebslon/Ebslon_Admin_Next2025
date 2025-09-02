import React, { useEffect, useRef, useState } from "react";
import CommenHeading from "../../_components/CommenHeading";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useNavigate, useParams } from "react-router-dom";
import { useGetAllBlogCategory } from "../../services/addblogcategory.service";
import { toastError, toastSuccess } from "../../utils/toast";
import {
  addBlog,
  useGetBlogById,
  useUpdateBlog,
  useAddBlog,
} from "../../services/blog.service";
import SelectDropdown from "../../utils/SelectDropdown";

export default function Add() {
  const { id } = useParams();
  const navigate = useNavigate();

  // State variables
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [altname, setAltname] = useState("");
  const [uploadschema, setUploadschema] = useState("");
  const [image, setImage] = useState("");
  const [metaname, setMetaname] = useState("");
  const [robotsTag, setRobotsTag] = useState("");
  const [metashortdescription, setMetashortdescription] = useState("");
  const [author, setAuthor] = useState("");
  const [metakeywords, setMetakeywords] = useState("");
  const [publisher, setPublisher] = useState("");
  const [description, setDescription] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Custom hooks
  const { mutateAsync: updateBlogMutation } = useUpdateBlog();
  const { mutateAsync: addBlogMutation } = useAddBlog();
  const { data: blogData } = useGetBlogById(id);
  const { data: categoriesData } = useGetAllBlogCategory();

  // Category dropdown state
  const [selectedCategory, setSelectedCategory] = useState({
    label: "Please Select Category",
    value: "",
  });

  // Reset form function
  const resetForm = () => {
    setName("");
    setAltname("");
    setUploadschema("");
    setImage("");
    setMetaname("");
    setRobotsTag("");
    setMetashortdescription("");
    setAuthor("");
    setMetakeywords("");
    setPublisher("");
    setDescription("");
    setCategory("");
    setSlug("");
    setSelectedCategory({ label: "Please Select Category", value: "" });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Form validation
  const validateForm = () => {
    if (!name) {
      toastError("Please enter Blog name");
      return false;
    }
    if (!slug) {
      toastError("Please enter slug");
      return false;
    }
    // if (!uploadschema) {
    //   toastError("Please enter upload schema");
    //   return false;
    // }
    if (!image) {
      toastError("Please upload image");
      return false;
    }
    if (!metaname) {
      toastError("Please enter meta title");
      return false;
    }
    if (!robotsTag) {
      toastError("Please enter robots tag");
      return false;
    }
    // if (!metashortdescription) {
    //   toastError("Please enter meta short description");
    //   return false;
    // }
    // if (!author) {
    //   toastError("Please enter author");
    //   return false;
    // }
    if (!metakeywords) {
      toastError("Please enter meta keywords");
      return false;
    }
    // if (!publisher) {
    //   toastError("Please enter publisher");
    //   return false;
    // }
    // if (!description) {
    //   toastError("Please enter description");
    //   return false;
    // }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const blogData = {
      name,
      altname,
      uploadschema,
      image,
      metaname,
      robotsTag,
      metashortdescription,
      author,
      metakeywords,
      publisher,
      slug,
      description,
      category: selectedCategory.value,
    };

    try {
      if (!id) {
        // Add new blog
        const { data: res } = await addBlogMutation(blogData);
        if (res?.message) {
          toastSuccess(res.message);
          resetForm();
          navigate("/blog/view");
        }
      } else {
        // Update existing blog
        const { data: res } = await updateBlogMutation({
          id,
          obj: blogData,
        });
        if (res) {
          toastSuccess("Blog updated successfully");
          resetForm();
          navigate("/blog/view");
        }
      }
    } catch (error) {
      console.error("Error submitting blog:", error);
      toastError("An error occurred while submitting the blog");
    }
  };

  const convertImageToBase64 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // Create category dropdown options
  const categoryOptions =
    categoriesData?.data?.data?.map((item: any) => ({
      value: item._id,
      label: item.categoryName,
    })) || [];

  // Load blog data for editing
  useEffect(() => {
    if (blogData?.data) {
      const blog = blogData.data;
      setName(blog.name || "");
      setAltname(blog.altname || "");
      setUploadschema(blog.uploadschema || "");
      setImage(blog.image || "");
      setMetaname(blog.metaname || "");
      setRobotsTag(blog.robotsTag || "");
      setMetashortdescription(blog.metashortdescription || "");
      setAuthor(blog.author || "");
      setMetakeywords(blog.metakeywords || "");
      setPublisher(blog.publisher || "");
      setDescription(blog.description || "");
      setCategory(blog.category || "");
      setSlug(blog.slug || "");

      // Set selected category for dropdown
      if (blog.category) {
        const selectedCat = categoryOptions.find(
          (cat: any) => cat.value === blog.category
        );
        if (selectedCat) {
          setSelectedCategory(selectedCat);
        }
      }
    }
  }, [blogData]);

  console.log(selectedCategory, "selectedCategory");

  return (
    <div className="bg-white shadow-md p-7 rounded-lg">
      <CommenHeading heading={id ? "Edit Blog" : "Add Blog"} />

      <form className="space-y-6 mt-4" onSubmit={handleSubmit}>
        <div>
          <label className="block font-medium mb-1">Select Blog Category</label>
          <SelectDropdown
            value={selectedCategory}
            setValue={setSelectedCategory}
            dropdownlist={categoryOptions}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1"> Blog Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Blog Name"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>
          <div>
            <label className="block mb-1">Slug Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Slug Name"
              onChange={(e) => setSlug(e.target.value)}
              value={slug}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">
              Upload Schema <span className="text-red-500">(Optional)</span>
            </label>
            <textarea
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              rows={3}
              placeholder="Upload Schema"
              onChange={(e) => setUploadschema(e.target.value)}
              value={uploadschema}
            />
          </div>
          <div>
            <label className="block mb-1">Upload Image</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              onChange={convertImageToBase64}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">Meta Title</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Meta Title"
              onChange={(e) => setMetaname(e.target.value)}
              value={metaname}
            />
          </div>
          <div>
            <label className="block mb-1">Robots Tag</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Robots Tag"
              onChange={(e) => setRobotsTag(e.target.value)}
              value={robotsTag}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">Meta Short Description</label>
            <textarea
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              rows={3}
              placeholder="Meta Short Description"
              onChange={(e) => setMetashortdescription(e.target.value)}
              value={metashortdescription}
            />
          </div>
          <div>
            <label className="block mb-1">Author</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Author"
              onChange={(e) => setAuthor(e.target.value)}
              value={author}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">Meta Keywords</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Meta Keywords"
              onChange={(e) => setMetakeywords(e.target.value)}
              value={metakeywords}
            />
          </div>
          <div>
            <label className="block mb-1">Publisher</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Publisher"
              onChange={(e) => setPublisher(e.target.value)}
              value={publisher}
            />
          </div>
        </div>

        <div>
          <label className="block mb-1">Description</label>
          <ReactQuill
            theme="snow"
            value={description}
            onChange={setDescription}
            className="bg-white"
            placeholder="Enter blog description"
          />
        </div>

        <div>
          <button
            type="submit"
            className="bg-[#fcaf35] px-4 py-2 rounded-md text-white hover:bg-[#e09a2a] transition-colors"
          >
            {id ? "Update Blog" : "Add Blog"}
          </button>
        </div>
      </form>
    </div>
  );
}
