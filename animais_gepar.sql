--
-- PostgreSQL database dump
--

\restrict R6ifO27QNIIeKlZDcvTzeOzOKgKMs7eWQz5Ixg4FksfOhV1kPmKmhOui8VD1fkp

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: animais; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.animais (id, nome, idade, castracao, sexo, pelagem, porte, descricao, foto, situacao, especie) FROM stdin;
1	Cusca e Panda	2 anos e meio	Não castradas	Fêmeas	Não informada	Grande	Cusca e Panda são duas irmãs dóceis e brincalhonas. Foram abandonadas quando filhotes e acolhidas por uma família. Por motivos de saúde dos responsáveis, estão procurando um novo lar cheio de amor e carinho.	/Animais%20Gepar/Cusca%20e%20Panda.png	Disponível	Cão
3	Cacau	Adulta	Castrada	Fêmea	Não informada	Médio	Cacau está à procura de uma família que lhe ofereça carinho, segurança e uma nova oportunidade de ser feliz.	/Animais%20Gepar/Cacau.png	Disponível	Cão
4	Milk	Não informada	Filhote	Macho	Não informada	Pequeno (6 kg)	Milk é um cãozinho de pequeno porte que procura um lar cheio de amor.	/Animais%20Gepar/Milk.png	Disponível	Cão
5	Bela	3 meses	Filhote	Fêmea	Não informada	Não informado	Uma filhotinha doce, carinhosa e cheia de amor para dar.	/Animais%20Gepar/Bela.png	Disponível	Cão
6	Plutão	5 meses	Filhote	Macho	Não informada	Grande	Um doce de cachorrinho que procura um lar com muito amor.	/Animais%20Gepar/Plut%C3%A3o.png	Disponível	Cão
7	Canela	3 a 4 meses	Filhote	Fêmea	Não informada	Médio	Uma filhotinha em busca de um lar cheio de amor, cuidado e responsabilidade.	/Animais%20Gepar/Canela.png	Disponível	Cão
8	Amora	3 a 4 meses	Filhote	Fêmea	Não informada	Médio	Amora procura uma família que possa oferecer muito amor e cuidado.	/Animais%20Gepar/Amora.png	Disponível	Cão
9	Bento	3 a 4 meses	Filhote	Macho	Não informada	Médio	Bento está em busca de um lar cheio de amor, cuidado e responsabilidade.	/Animais%20Gepar/Bento.png	Disponível	Cão
10	Mel	3 a 4 meses	Filhote	Fêmea	Não informada	Médio	Uma pequena filhotinha que procura um lar cheio de amor.	/Animais%20Gepar/Mel.png	Disponível	Cão
11	Joka	Adulto	Castrado	Macho	Não informada	Não informado	Joka está esperando uma oportunidade de encontrar uma família e receber muito carinho.	/Animais%20Gepar/Joka.png	Disponível	Cão
12	Tigrinha	8 meses	Castrada	Fêmea	Não informada	Pequeno/Médio	Tigrinha está disponível para adoção individual ou conjunta e procura uma família amorosa.	/Animais%20Gepar/Tigrinha.png	Disponível	Cão
13	Chiquinha	Adulta	Castrada	Fêmea	Não informada	Pequeno	Dócil e carinhosa, Chiquinha merece uma segunda chance e um lar cheio de amor.	/Animais%20Gepar/Chiquinha.png	Disponível	Cão
14	Ferrugem	Não informada	Será entregue castrado	Macho	Não informada	Pequeno/Médio	Um doce de cachorrinho à procura de um lar e de uma família responsável.	/Animais%20Gepar/Ferrugem.png	Disponível	Cão
15	Maria	Adulta	Castrada	Fêmea	Não informada	Não informado	Uma companheira leal, carinhosa e cheia de amor para dar.	/Animais%20Gepar/Maria.png	Disponível	Cão
16	Pretinho	3 meses	Não informada	Macho	Não informada	Não informado	Um filhotinho doce, carinhoso e cheio de amor para dar.	/Animais%20Gepar/Pretinho.png	Disponível	Cão
17	Faísca	3 meses	Filhote	Macho	Preta e branca	Pequeno	Faísca é um lindo gatinho de apenas 3 meses, com patinhas brancas e um olhar encantador. Está à procura de uma família que possa oferecer muito amor, carinho, proteção e um lar seguro para crescer feliz.	/Animais%20Gepar/Gatinhos/faisca.png	Disponível	Gato
18	Godofredo	3 meses	Filhote	Macho	Tigrada e branca	Pequeno	Godofredo é um lindo gatinho de apenas 3 meses, com pelagem tigrada, patinhas brancas e um olhar apaixonante. Procura uma família responsável que possa oferecer carinho, cuidado e um lar cheio de amor.	/Animais%20Gepar/Gatinhos/godofredo.png	Disponível	Gato
19	Mística	Aproximadamente 5 meses	Filhote	Fêmea	Cinza	Pequeno	Mística é uma linda gatinha cinza, muito meiga e carinhosa. Foi encontrada no pátio de um local de trabalho e acolhida temporariamente. Já está vermifugada e recebeu tratamento antipulgas. Agora procura uma família que possa oferecer um lar seguro, muito amor, cuidado e carinho.	/Animais%20Gepar/Gatinhos/mistica.png	Disponível	Gato
2	Paçoca	3 a 4 meses	Filhote	Macho	Não informada	Médio	Um filhotinho que procura um lar com muito amor, cuidado e responsabilidade.	/Animais%20Gepar/Pa%C3%A7oca.png	Disponível	Cão
\.


--
-- Name: animais_id_animal_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.animais_id_animal_seq', 20, true);


--
-- PostgreSQL database dump complete
--

\unrestrict R6ifO27QNIIeKlZDcvTzeOzOKgKMs7eWQz5Ixg4FksfOhV1kPmKmhOui8VD1fkp

