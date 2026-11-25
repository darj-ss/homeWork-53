import './Task.css'

interface Props {
    text: string
    id: string
}

const Task = (props: Props) => {
    return (
        <div className="task">
            <p className="task-text">{props.text}</p>
            <button type="button" className="btn">Delete</button>
        </div>
    )
};
export default Task;