import { useRef } from "react";
import Input from "./Input";
import Modal from "./Modal.jsx";

export default function NewProject({ onAdd, onCancel }) {
  const modal = useRef();

  const title = useRef();
  const description = useRef();
  const dueDate = useRef();

  function clickhandleSave() {
    const titleContent = title.current.value;
    const descriptionContent = description.current.value;
    const dueDateContent = dueDate.current.value;

    if (
      titleContent.trim() === "" ||
      descriptionContent.trim() === "" ||
      dueDateContent.trim() === ""
    ) {
      modal.current.open();
      return;
    }
    onAdd({
      title: titleContent,
      description: descriptionContent,
      dueDate: dueDateContent,
    });
  }

  return (
    <>
      <Modal ref={modal} buttonCaption="Okay">
        <h2 className="text-xl font-bold text-stone-800 my-4">Invalid Input</h2>
        <p className="text-stone-600 mb-4">
          Oops...looks like you forgot to enter a value
        </p>
        <p className="text-stone-600 mb-4">
          Please enter a value for every input field
        </p>
      </Modal>
      <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              className="text-stone-800 hover:text-stone-950"
              onClick={onCancel}>
              Cancel
            </button>
          </li>
          <li>
            <button
              className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
              onClick={clickhandleSave}>
              Save
            </button>
          </li>
        </menu>
        <div>
          <Input type="text" ref={title} label="Title" />
          <Input ref={description} label="Description" textarea />
          <Input type="date" ref={dueDate} label="Due Date" />
        </div>
      </div>
    </>
  );
}
