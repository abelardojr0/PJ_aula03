import axios from "axios";
import {
  CardGenero,
  CardStyled,
  CardTemporadas,
  ContainerBotoes,
} from "./style";
import {  useNavigate } from "react-router-dom";

export const Card = ({ anime }: any) => {
  const { id, nome, url_image, genero, quantidade_de_temporadas } = anime;
  const excluirAnime = async () => {
    try {
      const { data } = await axios.delete(
        `https://abel-animes.onrender.com/animes/${id}`,
      );
      console.log("Anime excluído com sucesso", data);
    } catch (error) {
      console.log("Erro ao excluir: ", error);
    }
  };
  const navigate = useNavigate()

  return (
    <CardStyled>
      <span>{id}</span>
      <h2>{nome}</h2>
      <img src={url_image} alt={`Poster do anime ${nome}`} />
      <CardGenero>Gênero: {genero}</CardGenero>
      <CardTemporadas>Temporadas: {quantidade_de_temporadas}</CardTemporadas>
      <ContainerBotoes>
        <button onClick={()=> navigate(`editar/${id}`)}>Editar</button>
        <button onClick={excluirAnime}>Excluir</button>
      </ContainerBotoes>
    </CardStyled>
  );
};
