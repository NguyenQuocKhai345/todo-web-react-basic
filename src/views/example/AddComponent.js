import React from 'react'

class AddComponent extends React.Component {

    state = {
        tittle: '',
        salary: '',
    }

    handleOnChangeJobTittle = (event) => {
        this.setState({
            tittle: event.target.value
        });
    }
    handleOnChangeSalary = (event) => {
        this.setState({
            salary: event.target.value
        });
    }
    handleSubmit = (event) => {
        event.preventDefault(); // ko load lai trang
        console.log('Check data: ', this.state)
        if (!this.state.tittle || !this.state.salary) {
            alert('Missing required params');
            return;
        }
        this.props.addNewJob({
            id: Math.floor(Math.random() * 1000),
            title: this.state.tittle,
            salary: this.state.salary
        })
        this.setState({
            tittle: '',
            salary: '',
        })
    }

    render() {
        return (
            <div>
                <form>
                    <label htmlFor='fname'>Job'Tittle:</label><br />
                    <input
                        type="text"
                        value={this.state.tittle}
                        onChange={(event) => this.handleOnChangeJobTittle(event)}
                    /><br />
                    <label htmlFor='lname'>Salary:</label><br />
                    <input
                        type='text'
                        value={this.state.salary}
                        onChange={(event) => this.handleOnChangeSalary(event)}
                    /><br />

                    <input type='submit' value='Submit'
                        onClick={(event) => this.handleSubmit(event)}
                    />
                </form>
            </div>
        );
    }
}

export default AddComponent;
