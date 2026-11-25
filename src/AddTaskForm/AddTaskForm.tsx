import './AddTaskForm.css'

interface Props {

}

const AddTaskForm = (props: Props) => {
    return (
        <form className="task-form">
            <input type='text'
                   placeholder='Enter something...'
                   className="task-input"
                   id="task-input"/>
            <button type="submit" className="btn">Add Task</button>
        </form>
    )
};
export default AddTaskForm;