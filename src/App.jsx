
import Card from "./components/Card"
import ProductCard from "./components/ProductCard"
import StudentCard from "./components/StudentCard"
import Accordian from "./components/Accordian"
import ProgressBar from "./components/ProgressBar"
import EmployeeTable from "./components/EmployeeTable"
import Productmodal from "./components/Productmodal"
function App() {
const employees =[
  {
    id:1,
    name:"Sonal Kumbhar",
    designation:"React Developer",
    salary:50000

  },
  {
    id:2,
    name:"Samruddhi Shinde",
    designation:"java Developer",
    salary:55000

  },
  {
    id:3,
    name:"Sanika Lad",
    designation:"CSS Developer",
    salary:60000

  },
  {
    id:4,
    name:"Omkar Patil",
    designation:"Frontend Developer",
    salary:70000

  }

]

  return (
    <>
      <h1>Welcome to Concepts</h1>
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <Card title="Todays match Nz vs India" description="This is a simple card. lorem ipsum dolor sit amet." />
          </div>
          <div className="col-md-4">
            <Card title="Todays match Nz vs India" description="This is a simple card. lorem ipsum dolor sit amet." />
          </div>
          <div className="col-md-4">
            <Card title="Todays match Nz vs India" description="This is a simple card. lorem ipsum dolor sit amet." />
          </div>
        </div>
      </div>

      <hr>
      </hr>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <StudentCard name="Sonal Kumbhar" course="React" duration="3 months" status="Active" />
          </div>

          <div className="col-md-6">
            <StudentCard name="Neha Marathe" course="marn" duration="2 months" status="deactive" />
          </div>

          <div className="col-md-6">
            <StudentCard name="Sanika Lad" course="html" duration="1 months" status="Active" />
          </div>

          <div className="col-md-6">
            <StudentCard name="Omkar patil" course="css" duration="4 months" status="deactive" />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <ProductCard image="https://media.istockphoto.com/id/520700958/photo/beautiful-flowers-background.jpg?s=612x612&w=0&k=20&c=A7WF8MScj3YNBTA-qFQEKm-Xphzmi_mfaOqjq27--j4=" productName="Flower" price={10} available={true} />
          </div>

          <div className="col-md-6">
            <ProductCard image="https://media.istockphoto.com/id/520700958/photo/beautiful-flowers-background.jpg?s=612x612&w=0&k=20&c=A7WF8MScj3YNBTA-qFQEKm-Xphzmi_mfaOqjq27--j4=" productName="Flower" price={10} available={true} />
          </div>

          <hr />

          <hr />

          <div className="container mt-4">
            <div className="row">

              {/* Left Side - Accordion */}
              <div className="col-md-6">

                <h2>Frequently Asked Questions</h2>

                <Accordian
                  id="1"
                  title="How it works?"
                  content="Bootstrap is a powerful, feature-packed frontend toolkit. Build anything—from prototype to production—in minutes."
                />

                <Accordian
                  id="2"
                  title="What is React?"
                  content="React is a JavaScript library used to build interactive and reusable user interfaces."
                />

              </div>

              {/* Right Side - My Skills */}
              <div className="col-md-6">

                <h2>My Skills</h2>

                <ProgressBar
                  subject="HTML"
                  percent={80}
                  color="info"
                />

                <ProgressBar
                  subject="JAVA"
                  percent={60}
                  color="success"
                />

                <ProgressBar
                  subject="CSS"
                  percent={100}
                  color="warning"
                />

              </div>

            </div>
          </div>
        </div>
      </div>
      
      <hr></hr>
      <div className="container">
        <div className="row">
          <h2>Employees Details</h2>
          <div className="com-md-12">
            <EmployeeTable employees ={employees} />
          </div>
        </div>
      </div>

      <hr />


<div className="container mt-4">
    <h2 className="text-center mb-4">Product Details</h2>

    <div className="row">

        <div className="col-md-4">
            <Productmodal
                id="one"
                title="Product 1"
                productname="Laptop"
                description="This is a high-performance laptop."
                buttonname="Buy Now"
            />
        </div>

        <div className="col-md-4">
            <Productmodal
                id="two"
                title="Product 2"
                productname="Mobile"
                description="This is a latest smartphone."
                buttonname="Add to Cart"
            />
        </div>

        <div className="col-md-4">
            <Productmodal
                id="three"
                title="Product 3"
                productname="Headphones"
                description="These are wireless headphones."
                buttonname="View Details"
            />
        </div>

    </div>
</div>


    </>
  )
}

export default App
