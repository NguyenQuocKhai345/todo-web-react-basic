import React from 'react';
import ChildComponent from './ChildComponent'
import FunctionComponent from './FunctionComponent'
import AddComponent from './AddComponent'
/*
state : cap nhat real time ma khong can load lai trang


*/

class MyComponent extends React.Component {
    // state = {
    //     name: 'MyComponent1',
    //     channel: 'Khai Nguyen',
    // }
    // // mỗi lần cập nhật state thì component sẽ tự động render lại

    // handleOnChangeName = (event) => {
    //     this.setState({ // cap nhat state
    //         name: event.target.value
    //     });
    // }

    // handleClickButton = () => {
    //     alert('Click me');
    // }





    state = {

        arrJobs: [
            { id: 'job1', title: 'Developer', salary: '500' },
            { id: 'job2', title: 'Tester', salary: '400' },
            { id: 'job3', title: 'Manager', salary: '1000' }
        ]
    }

    addNewJob = (job) => {
        this.setState({
            arrJobs: [...this.state.arrJobs, job]
        })

        // let currJob = this.state.arrJobs;
        // currJob.push(job);
        // this.setState({
        //     arrJobs: currJob
        // }) cách 2
        console.log('Check job from parent: ', job)

    }

    deleteJob = (job) => {
        // let index = this.state.arrJobs.indexOf(job);
        // let currentJobs = this.state.arrJobs;
        // currentJobs.splice(index, 1);
        // this.setState({
        //     arrJobs: currentJobs
        // })

        let currentJobs = this.state.arrJobs;
        currentJobs = currentJobs.filter(item => item.id !== job.id) // lọc bỏ phần tử được click
        this.setState({
            arrJobs: currentJobs
        })
    }




    render() {
        //let name = 'MyComponent2';



        return (
            // React.Fragment : cach in 2 div
            <>
                {/* <div className="first">
                    {console.log('This is Log')}
                    <h1>Hello from {name}!</h1>

                    <input value={this.state.name} type="text"
                        onChange={(event) => this.handleOnChangeName(event)} />
                    <p>My name is {this.state.name}</p>

                </div>
                <div className="second">
                    <p>This is another div</p>
                    Hello from {this.state.channel}!
                </div>
                <div className='third'>
                    <button onClick={() => this.handleClickButton()}>Click me</button>
                </div> */}




                <AddComponent
                    addNewJob={this.addNewJob}
                />
                <ChildComponent
                    arrJobs={this.state.arrJobs}
                    deleteJob={this.deleteJob}
                />
                {/* <FunctionComponent
                    name={this.state.firstName}
                    age={'24'}
                    adress={'HN'}
                    arrJobs={this.state.arrJobs}
                /> */}



            </>
        );
    }
}

export default MyComponent;