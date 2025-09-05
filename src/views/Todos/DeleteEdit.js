import React from 'react'
import { ToastContainer, toast } from 'react-toastify';

class DeleteEdit extends React.Component {




    handleDeleteTodo = (item) => {
        this.props.deleteTodo(item);
    }

    handleOnEdit = (item) => {
        this.props.editTodoFunc(item);
        console.log('Check edit item: ', item)
    }

    handleEditOnChange = (event) => {
        this.props.editOnChange(event);
    }

    handleOnSave = (newtitle) => {
        this.props.saveTodoFunc(newtitle);
    }

    render() {


        return (

            <div className="list-todo-content">
                {this.props.listTodo && this.props.listTodo.length > 0 &&
                    this.props.listTodo.map((item, index) => {
                        // console.log(item)
                        return (
                            <div className="todo-child1" key={item.id}>
                                {this.props.isEmptyObj === true ?
                                    <span> {index + 1} - {item.title} </span>
                                    :
                                    <>
                                        {/* {console.log('Check current item edit: ', item)}
                                        {console.log('Check current edit todo: ', this.props.editTodo)} */}
                                        {this.props.editTodo && this.props.editTodo.id === item.id ?
                                            <span> {index + 1} -<input value={this.props.editTodo.title}
                                                onChange={(event) => this.handleEditOnChange(event)}
                                            /></span>
                                            :
                                            <span> {index + 1} - {item.title} </span>
                                        }
                                    </>

                                }

                                {this.props.editTodo && this.props.editTodo.id === item.id ? (
                                    <button className="Save"
                                        onClick={(event) => this.handleOnSave(this.props.editTodo.title)}
                                    >
                                        Save
                                    </button>
                                ) : (
                                    <button className="Edit"
                                        onClick={(event) => this.handleOnEdit(item)}
                                    >
                                        Edit
                                    </button>
                                )}


                                <button className="Delete"
                                    onClick={(event) => this.handleDeleteTodo(item)}
                                >Delete</button>
                            </div>
                        )
                    })
                }


            </div>
        );
    }
}
export default DeleteEdit;