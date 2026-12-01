
import Card from "./components/Card"
import ProductCard from "./components/ProductCard"
import StudentCard from "./components/StudentCard"
function App() {
  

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
        <ProductCard image="https://img.magnific.com/free-photo/colorful-chrysanthemums_181624-17258.jpg?semt=ais_hybrid&w=740&q=80" productName="Flower" price={10} available={true} />
      </div>
    </div>
   </div>
      
    </>
  )
}

export default App
