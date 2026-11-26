import './AddTaskForm.css'
import React from "react";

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
            <label htmlFor="task-input" className="input-label">New task:</label>
            <div className="input-wrap">
                <input type='text'
                       placeholder='Enter something...'
                       className="task-input"
                       id="task-input"
                       value={ currentTask }
                       onChange={ onChangeTask }
                       required/>
                <button type="submit" className="btn">Add Task</button>
            </div>

        </form>
    )
};
export default AddTaskForm;