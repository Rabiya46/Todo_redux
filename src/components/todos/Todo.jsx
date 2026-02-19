import { useState } from "react";
import { RiTodoFill, RiDeleteBin2Line } from "react-icons/ri";
import { FaCheck } from "react-icons/fa";
import { BiSolidEdit } from "react-icons/bi";
import styled from "styled-components";
import ModalDel from "./ModalDel";

const Todo = ({ todo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [changeText, setChangeText] = useState(todo.text);

  const modalHandler = () => setIsOpen((prev) => !prev);

  const editHandler = () => setEdit((prev) => !prev);

  const handleDelete = () => {};

  const handleToggle = () => {};

  const handleUpdate = () => {
    setEdit(false);
  };

  return (
    <TodoContainer className={todo?.isCompleted ? "completedTodo" : ""}>
      <TodoIcon className="todoIcon" />
      <TodoText>{todo?.text}</TodoText>

      <DateText>{todo.date}</DateText>

      <DeleteIcon onClick={modalHandler} className="deleteIcon" />

      {isOpen && (
        <ModalDel onClose={modalHandler}>
          <h2>Are you sure?</h2>
          <button onClick={handleDelete}>yes</button>
        </ModalDel>
      )}

      {edit && (
        <ModalDel onClose={editHandler}>
          <h3>Enter your updated todo...</h3>
          <input
            type="text"
            value={changeText}
            onChange={(e) => setChangeText(e.target.value)}
          />
          <button onClick={handleUpdate}>Save</button>
        </ModalDel>
      )}

      <BiEdit onClick={editHandler} className="edit" />
      <CheckIcon onClick={handleToggle} className="checkIcon" />
    </TodoContainer>
  );
};

export default Todo;

const TodoContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 20px;
  margin: 15px 0;
  font-size: 1.5rem;
  border-radius: 5px;
  border: 2px solid #555;
  color: #112d49;
  background-color: #fbfef9;
  &.completedTodo {
    background-color: unset;
    border-color: gray;
    color: gray;
  }
  &.completedTodo .todoIcon,
  &.completedTodo .checkIcon,
  &.completedTodo .deleteIcon {
    color: gray;
  }
`;

const TodoText = styled.div`
  width: 100%;
  text-align: left;
`;

const TodoIcon = styled(RiTodoFill)`
  font-size: 30px;
  margin-right: 10px;
  color: teal;
`;

const DeleteIcon = styled(RiDeleteBin2Line)`
  cursor: pointer;
  color: lightgrey;
  padding: 0 7px;
  font-size: 48px;
  transition: transform 0.3s;
  &:hover {
    cursor: pointer;
    transform: scale(1.1);
    color: red;
  }
`;

const CheckIcon = styled(FaCheck)`
  cursor: pointer;
  color: lightgrey;
  padding: 0 7px;
  font-size: 43px;
  transition: transform 0.3s;
  &:hover {
    cursor: pointer;
    transform: scale(1.1);
    color: green;
  }
`;

const BiEdit = styled(BiSolidEdit)`
  cursor: pointer;
  color: lightgrey;
  padding: 0 7px;
  font-size: 43px;
  transition: transform 0.3s;
  &:hover {
    cursor: pointer;
    transform: scale(1.1);
    color: blue;
  }
`;

const DateText = styled.p`
  font-size: 15px;
  color: grey;
`;
