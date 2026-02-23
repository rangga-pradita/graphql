import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import "./styles.css";

const GET_POKEMON = gql`
  query GetPokemon($name: String!){
    pokemon(name:$name){
      name
      image
    }
  }
`;

export default function App(){
  const { data, loading, error, refetch } = useQuery(GET_POKEMON, {
    variables: {name: "bulbasaur"}
  });
  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error mengambil data</h2>;

  return(
    <div className="App">
      <h1>Hallo Para Murid Jayajay GraphQL!</h1>
      <h3>Kali ini kita akan belajar tentang GraphQL</h3>
      <hr/>
      <h1 style={{ textTransform: "capitalize" }}>{data?.pokemon?.name}</h1>

      <img src= {data?.pokemon?.image} alt= {data?.pokemon?.name}/>

      <br/><br/>
      <button onClick={() => refetch()}>
        Refresh
      </button>
    </div>
  );
}