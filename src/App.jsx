import Header from "./Header";
import Body from "./Body";
import Card from "./Card";
import Bikes from "./Bikes"

function App() {
  

  return (
    <>
      <Header />
      <Body />
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {Bikes.map((bike) => {
          return (
            <Card
              key={bike.id}
              imageSrc={bike.imageSrc}
              imageAlt={bike.imageAlt}
              bikeName={bike.bikeName}
              bikeDescription={bike.bikeDescription}
            />
          )
        })}
      </div>
    </>
  )
}

export default App
