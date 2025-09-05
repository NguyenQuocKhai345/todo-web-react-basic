import React from 'react';


const FunctionComponent = (props) => {
    console.log('>>> Check props in FunctionComponent: ', props)
    let { arrJobs } = props

    return (
        <>



            {/* <div>This is {this.props.name} - {this.props.age} - {this.props.adress}</div> */}
            {/* <div>This is {name} - {age} - {adress}</div> */}
            <div className='job-list'>
                {
                    arrJobs.map((item, index) => {
                        return (
                            // thêm id để tránh lỗi key
                            <div key={item.id}>
                                {item.title} - {item.salary}$
                            </div>
                        )
                    })}
            </div>


        </>
    );
}
export default FunctionComponent;