import React from 'react'
import './ListTodo.scss'
import AddTodo from './AddTodo'
import DeleteEdit from './DeleteEdit'
import { ToastContainer, toast } from 'react-toastify';

class ListTodo extends React.Component {

    state = {
        listTodo: [
            { id: 'todo1', title: 'Doing homework' },
            { id: 'todo2', title: 'Fixing bug' }
        ],
        editTodo: {}
    }

    addTodo = (todo) => {
        // let currTodo = this.state.listTodo;
        // currTodo.push(todo);
        // this.setState({
        //     listTodo: currTodo
        // })
        this.setState({
            listTodo: [...this.state.listTodo, todo]
        })
        toast.success("Wow so easy!");
        console.log('Check todo: ', this.state.listTodo)
    }


    deleteTodo = (item) => {
        let currentTodos = this.state.listTodo;
        currentTodos = currentTodos.filter(todo => todo.id !== item.id) // lọc bỏ phần tử được click
        this.setState({
            listTodo: currentTodos
        })
        toast.success("Delete todo successfully!");
    }

    editTodoFunc = (item) => {
        this.setState({
            editTodo: item
        })
        console.log('Check edit todo: ', item)
    }

    editOnChange = (event) => {
        this.setState({
            editTodo: {
                ...this.state.editTodo,
                title: event.target.value
            }
        })
    }

    saveTodoFunc = (newtitle) => {
        this.setState({
            listTodo: this.state.listTodo.map(todo =>
                todo.id === this.state.editTodo.id ? { ...todo, title: newtitle } : todo
            ),
            editTodo: {}
        })
        toast.success("Update todo successfully!");
    }

    render() {

        let { listTodo, editTodo } = this.state;
        let isEmptyObj = !editTodo || Object.keys(editTodo).length === 0;
        console.log('Check empty obj: ', isEmptyObj)
        return (
            <div className="list-todo-container">
                {console.log('>>> Check render')}
                <AddTodo
                    addTodo={this.addTodo}
                    listTodo={this.state.listTodo}
                />

                <DeleteEdit
                    listTodo={this.state.listTodo}
                    deleteTodo={this.deleteTodo}
                    editTodoFunc={this.editTodoFunc}
                    editTodo={this.state.editTodo}
                    isEmptyObj={isEmptyObj}
                    editOnChange={this.editOnChange}
                    saveTodoFunc={this.saveTodoFunc}
                />

            </div>
        );
    }
}

export default ListTodo;