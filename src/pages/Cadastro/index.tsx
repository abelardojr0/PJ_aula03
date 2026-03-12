import React, { useState } from "react";
import { Title } from "../../utils/globalStyle";
import { FormStyled } from "./style";
import axios from "axios";

export const Cadastro = () => {
  const [nome, setNome] = useState<string>("");
  const [url_image, setUrlImg] = useState<string>("");
  const [genero, setGenero] = useState<string>("");
  const [quantidade_de_temporadas, setQuantidadeTemporadas] =
    useState<string>("");

  const enviarDados = async (e: React.SubmitEvent) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("https://abel-animes.onrender.com/animes", {
        nome,
        url_image,
        genero,
        quantidade_de_temporadas,
      });
      console.log("Anime cadastrado com sucesso.", data)
    } catch (error) {
      console.log("Error ao enviar: ", error);
    }
  };

  return (
    <>
      <Title>Cadastro de Animes</Title>
      <FormStyled onSubmit={enviarDados}>
        <input
          type="text"
          id="titulo"
          name="titulo"
          placeholder="Título do Anime*"
          required
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="url"
          id="url_img"
          name="url_img"
          placeholder="URL da Imagem*"
          required
          onChange={(e) => setUrlImg(e.target.value)}
        />
        <input
          type="text"
          id="genero"
          name="genero"
          placeholder="Gênero do Anime*"
          required
          onChange={(e) => setGenero(e.target.value)}
        />
        <input
          type="number"
          id="temporadas"
          name="temporadas"
          placeholder="N° de Temporadas*"
          required
          onChange={(e) => setQuantidadeTemporadas(e.target.value)}
        />
        <button>Cadastrar</button>
      </FormStyled>
    </>
  );
};
