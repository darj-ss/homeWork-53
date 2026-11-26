import './Task.css'
import type {MouseEventHandler} from "react";

interface Props {
    text: string;
    id: string;
    onRemove: MouseEventHandler;
}

const Task = (props: Props) => {
    const { text, onRemove } = props;

    return (
        <div className="task">
            <p className="task-text">{ text }</p>
            <button type="button"
                    onClick={ onRemove }
                    className="btn">Delete</button>
        </div>
    )
};
export default Task;