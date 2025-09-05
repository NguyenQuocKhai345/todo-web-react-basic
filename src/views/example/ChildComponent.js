import React from 'react';
import './Demo.scss'
/*
state : cap nhat real time ma khong can load lai trang


*/

class ChildComponent extends React.Component {

    state = {
        showJobs: false
    }

    handleShowHide = () => {
        this.setState({
            showJobs: !this.state.showJobs
        })
    }

    handleDeleteJob = (job) => {
        this.props.deleteJob(job);
    }

    render() {

        // khai báo ngắn gọn
        // let name = this.props.name
        // let age = this.props.age

        let { name, age, adress, arrJobs } = this.props
        let { showJobs } = this.state;

        return (
            <>
                {showJobs === false ?
                    <div>
                        <button className='btn-show'
                            onClick={() => this.handleShowHide()}>
                            Show
                        </button>
                    </div>
                    :
                    <>
                        {/* <div>This is {this.props.name} - {this.props.age} - {this.props.adress}</div> */}
                        {/* <div>This is {name} - {age} - {adress}</div> */}
                        <div className='job-list'>
                            {arrJobs.map((item, index) => {
                                return (
                                    // thêm id để tránh lỗi key
                                    <div key={item.id}>
                                        {item.title} - {item.salary}$ <> </>
                                        <span onClick={(event) => this.handleDeleteJob(item)}>x</span>
                                    </div>
                                )
                            })}
                        </div>
                        <div>
                            <button onClick={() => this.handleShowHide()}>Hide</button>
                        </div>
                    </>
                }


            </>
        );
    }
}

export default ChildComponent;