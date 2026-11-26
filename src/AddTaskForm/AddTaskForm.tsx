import './AddTaskForm.css'
import React from "react";
//import Task from '../Task/Task.tsx'
import type {ChangeEventHandler} from "react";

interface Props {
    currentTask: string;
    onChangeTask: ChangeEventHandler<HTMLInputElement>;
    onAddTask: React.SubmitEventHandler<HTMLFormElement>;
}

const AddTaskForm = (props: Props) => {
    const { currentTask, onChangeTask, onAddTask } = props;

    return (
        <form className="task-form" onSubmit={ onAddTask }>
            <input type='text'
                   placeholder='Enter something...'
                   className="task-input"
                   id="task-input"
                   value={ currentTask }
                   onChange={ onChangeTask }/>
            <button type="submit" className="btn">Add Task</button>
        </form>
    )
};
export default AddTaskForm;