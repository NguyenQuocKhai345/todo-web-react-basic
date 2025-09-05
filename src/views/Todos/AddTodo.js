import React from 'react'
import { ToastContainer, toast } from 'react-toastify';

class AddTodo extends React.Component {
    state = {
        title: ''
    }

    handleOnChangeAdd = (event) => {
        this.setState({
            title: event.target.value
        })
    }

    handleOnclickAdd = (event) => {
        if (this.state.title === '') {
            toast.error("Missing title");
            return;
        }
        this.props.addTodo({
            id: Math.floor(Math.random() * 1000),
            title: this.state.title,
        })
        this.setState({
            title: ''
        })
    }
    render() {
        return (
            <div className="add-list">
                <input type="text"
                    value={this.state.title}
                    onChange={(event) => this.handleOnChangeAdd(event)}
                />
                <button type="button" className="add"
                    onClick={(event) => this.handleOnclickAdd(event)}
                >Add
                </button>
            </div>
        );
    }
}

export default AddTodo;