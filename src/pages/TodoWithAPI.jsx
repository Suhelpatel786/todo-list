import { Field, Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import * as Yup from "yup";
import { CATEGORY } from "../Utility";
import axios from "axios";
import TodoListCard from "../components/TodoListCard";
const TodoWithAPI = () => {
  //Array for storing tasks
  const [taskContainer, setTaskContainer] = useState([]);

  //form validations
  const FormSchema = Yup.object().shape({
    name: Yup.string().required("Name field is required"),
    color: Yup.string().required("Color field is required"),
    category: Yup.string().required("Category field is required"),
    price: Yup.number("Please enter valid number").required(
      "Price field is required"
    ),
  });

  //states to update task
  const [updateTaskData, setUpdateTaskData] = useState();
  const [isUpdateTask, setIsUpdateTask] = useState(false);

  //add task api
  const addTask = async (values, resetForm) => {
    await axios
      .post("https://crudnext.onrender.com/api/products", {
        name: values?.name,
        color: values?.color,
        category: values?.category,
        price: values?.price,
      })
      .then((response) => console.log(response.data))
      .catch((errors) => console.log(errors));

    getTasks();

    //reseting form after adding data
    resetForm();
  };

  //get tasks api
  const getTasks = async () => {
    await axios
      .get("https://crudnext.onrender.com/api/products")
      .then((response) => {
        setTaskContainer(response?.data?.result);
      })
      .catch((errors) => console.log(errors));
  };

  //update task data setup & api
  const udpateTasks = (task) => {
    setIsUpdateTask(true);
    setUpdateTaskData(() => task);
  };

  const updateTaskAPI = async (task) => {
    await axios
      .put(
        `https://crudnext.onrender.com/api/products/${updateTaskData?._id}`,
        {
          name: task?.name,
          color: task?.color,
          category: task?.category,
          price: task?.price,
        }
      )
      .then((response) => {
        console.log(response);
      })
      .catch((errors) => console.log(errors));

    //get api to show the updated results
    getTasks();

    //back to normal state
    setIsUpdateTask(false);
    setUpdateTaskData();
  };

  //delete task api
  const deleteTaskAPI = async (todo) => {
    await axios
      .delete(`https://crudnext.onrender.com/api/products/${todo?._id}`)
      .then((response) => console.log(response))
      .catch((errors) => console.log(errors));

    //get api to show the updated results
    getTasks();
  };

  //calling getTasks api when page load
  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div className="py-8 px-12">
      <h1 className="text-center font-semibold text-4xl mb-2">
        Welcome To Todo List App
      </h1>

      {/* todo list form  */}
      <Formik
        enableReinitialize={true}
        initialValues={{
          name: updateTaskData?.name || "",
          color: updateTaskData?.color || "",
          price: updateTaskData?.price || "",
          category: updateTaskData?.category || "",
        }}
        validationSchema={FormSchema}
        onSubmit={(values, { resetForm }) => {
          if (!isUpdateTask) {
            addTask(values, resetForm);
          } else {
            updateTaskAPI(values);
          }
        }}
      >
        {({ errors, touched }) => (
          <div className="w-full flex align-center justify-center">
            <Form>
              <div className="m-4">
                <Field
                  name="name"
                  type="text"
                  className="w-xl block border-none bg-white py-1.5 px-1.5 text-xl text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  placeholder="Enter Name"
                />
                {errors.name && touched.name ? (
                  <div style={{ color: "red" }}>{errors.name}</div>
                ) : null}
              </div>

              <div className="m-4">
                <Field
                  name="color"
                  className="w-xl block border-none bg-white py-1.5 px-1.5 text-xl text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  type="text"
                  placeholder="Enter Color"
                />
                {errors.color && touched.color ? (
                  <div style={{ color: "red" }}>{errors.color}</div>
                ) : null}
              </div>

              <div className="m-4">
                <Field
                  as="select"
                  className="w-xl block border-none bg-white py-1.5 px-1.5 text-xl text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  name="category"
                  placeholder="Select Category"
                >
                  <option value={""}>Select Category</option>
                  {CATEGORY.map((option) => (
                    <option value={option} key={option}>
                      {option}
                    </option>
                  ))}
                </Field>
                {errors.category && touched.category ? (
                  <p style={{ color: "red" }}>{errors.category}</p>
                ) : null}
              </div>

              <div className="m-4">
                <Field
                  name="price"
                  className="w-xl block border-none bg-white py-1.5 px-1.5 text-xl text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  placeholder="Enter Price"
                />
                {errors.price && touched.price ? (
                  <div style={{ color: "red" }}>{errors.price}</div>
                ) : null}
              </div>
              <button
                className="cursor-pointer mx-4 m1-2 text-white text-xl bg-blue-500 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-200 font-medium rounded-lg px-5 py-2.5 text-center"
                type="submit"
              >
                Submit
              </button>
            </Form>
          </div>
        )}
      </Formik>

      <div className="p-2 my-8 w-full gap-4 flex align-center jusfity-evenly flex-wrap">
        {taskContainer?.map((task) => (
          <TodoListCard
            todo={task}
            deleteTask={deleteTaskAPI}
            updateTask={udpateTasks}
            key={task?._id}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoWithAPI;
