import * as Yup from "yup";
import { Field, Form, Formik } from "formik";
import { CATEGORY } from "../Utility";
import TodoListCard from "../components/TodoListCard";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const Home = () => {
  //Array for storing tasks
  const [taskContainer, setTaskContainer] = useState([]);

  //for unique task id
  const [taskId, setTaskId] = useState(uuidv4());

  //states to update tasks
  const [updateTaskData, setUpdateTaskData] = useState();
  const [isUpdateTask, setIsUpdateTask] = useState(false);

  //form validations
  const FormSchema = Yup.object().shape({
    name: Yup.string().required("Name field is required"),
    color: Yup.string().required("Color field is required"),
    category: Yup.string().required("Category field is required"),
    price: Yup.number("Please enter valid number").required(
      "Price field is required"
    ),
  });

  //unique id for task
  const generateIdForTask = () => {
    const newUuid = uuidv4();
    setTaskId(() => newUuid);
  };

  //Delete task
  const deleteTask = (todo) => {
    const updatedTaskList = taskContainer.filter(
      (task) => task?.id !== todo?.id
    );

    setTaskContainer(() => updatedTaskList);
  };

  //update task
  const updateTask = (todo) => {
    setIsUpdateTask(true);
    setUpdateTaskData(() => todo);
  };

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
            generateIdForTask();
            setTaskContainer((prev) => [...prev, { id: taskId, ...values }]);
          } else {
            const updatedTaskList = taskContainer.filter(
              (task) => task?.id !== updateTaskData?.id
            );

            setTaskContainer((prev) => [
              ...updatedTaskList,
              { id: updateTaskData?.id, ...values },
            ]);

            //back to normal state
            setIsUpdateTask(false);
            setUpdateTaskData();
          }

          //reseting form
          resetForm();
        }}
      >
        {({ errors, touched }) => (
          <div className="w-full flex align-center justify-center">
            <Form>
              <div className="m-4">
                <Field
                  name="name"
                  className="w-xl block border-none bg-white py-1.5 px-1.5 text-xl text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  type="text"
                  placeholder="Enter Name"
                />
                {errors.name && touched.name ? (
                  <div style={{ color: "red" }}>{errors.name}</div>
                ) : null}
              </div>

              <div className="m-4">
                <Field
                  name="color"
                  type="text"
                  className="w-xl block border-none bg-white py-1.5 px-1.5 text-xl text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  placeholder="Enter Color"
                />
                {errors.color && touched.color ? (
                  <div style={{ color: "red" }}>{errors.color}</div>
                ) : null}
              </div>

              <div className="m-4">
                <Field
                  as="select"
                  name="category"
                  className="w-xl block border-none bg-white py-1.5 px-1.5 text-[20px] focus:outline-none"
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
                type="submit"
                className="cursor-pointer mx-4 m1-2 text-white text-xl bg-blue-500 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-200 font-medium rounded-lg px-5 py-2.5 text-center"
              >
                Submit Task
              </button>
            </Form>
          </div>
        )}
      </Formik>

      <div className="p-2 my-8 gap-4 flex align-center jusfity-evenly flex-wrap">
        {taskContainer?.map((task) => (
          <TodoListCard
            todo={task}
            deleteTask={deleteTask}
            updateTask={updateTask}
            key={task?.id}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
