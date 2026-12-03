--
-- PostgreSQL database dump
--

\restrict 03Uedx02qpL1sYe9OIhrIIM588UbBL0GbXgpn2gPIQvOecv0KI9NUMzaFHYaRli

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.4

-- Started on 2026-12-02 16:13:19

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

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 222 (class 1259 OID 16465)
-- Name: animais; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.animais (
    id bigint CONSTRAINT animais_id_animal_not_null NOT NULL,
    nome character varying(100) NOT NULL,
    idade integer,
    castracao boolean,
    sexo character varying(20),
    pelagem character varying(60),
    porte character varying(20),
    descricao text,
    foto text,
    situacao character varying(30) DEFAULT 'Disponível'::character varying
);


--
-- TOC entry 221 (class 1259 OID 16464)
-- Name: animais_id_animal_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.animais ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.animais_id_animal_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 220 (class 1259 OID 16431)
-- Name: solicitacoes_adocao; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.solicitacoes_adocao (
    id_solicitacao integer NOT NULL,
    nome_interessado character varying(150) NOT NULL,
    whatsapp character varying(20) NOT NULL,
    maior_18 boolean NOT NULL,
    animal_procurado character varying(100) NOT NULL,
    id_animal bigint,
    condicoes_moradia text NOT NULL,
    situacao_imovel_familia text NOT NULL,
    rotina_cuidados text NOT NULL,
    leu_guia boolean NOT NULL,
    data_envio timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    status_analise character varying(30) DEFAULT 'Pendente'::character varying,
    CONSTRAINT chk_animal_procurado CHECK (((animal_procurado)::text = ANY ((ARRAY['Um cachorrinho'::character varying, 'Um gatinho'::character varying, 'Já me apaixonei por um específico do site'::character varying])::text[]))),
    CONSTRAINT chk_condicoes_moradia CHECK ((condicoes_moradia = ANY (ARRAY['Casa com pátio fechado e portão seguro (sem rotas de fuga)'::text, 'Apartamento ou casa com janelas/sacadas teladas'::text, 'Ainda vou telar as janelas ou ajustar o portão antes de buscar'::text, 'Ele poderá dar voltinhas na rua livremente'::text]))),
    CONSTRAINT chk_leu_guia CHECK ((leu_guia = true)),
    CONSTRAINT chk_maior_18 CHECK ((maior_18 = true)),
    CONSTRAINT chk_rotina_cuidados CHECK ((rotina_cuidados = ANY (ARRAY['Vai ficar dentro de casa com a família, com ração, vacinas e veterinário em dia'::text, 'Vai ficar em área externa coberta, com todo cuidado e visitas ao veterinário'::text, 'Vai ficar solto no quintal ou preso para cuidar da casa'::text]))),
    CONSTRAINT chk_situacao_imovel_familia CHECK ((situacao_imovel_familia = ANY (ARRAY['Sim! Imóvel próprio (ou alugado com autorização) e todos da casa querem muito'::text, 'Quase tudo certo, só falta confirmar com o proprietário ou alguém da família'::text, 'Ainda não sei se permitem animais aqui'::text]))),
    CONSTRAINT solicitacoes_adocao_check CHECK (((((animal_procurado)::text = 'Já me apaixonei por um específico do site'::text) AND (id_animal IS NOT NULL)) OR (((animal_procurado)::text <> 'Já me apaixonei por um específico do site'::text) AND (id_animal IS NULL))))
);


--
-- TOC entry 219 (class 1259 OID 16430)
-- Name: solicitacoes_adocao_id_solicitacao_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.solicitacoes_adocao_id_solicitacao_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5029 (class 0 OID 0)
-- Dependencies: 219
-- Name: solicitacoes_adocao_id_solicitacao_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.solicitacoes_adocao_id_solicitacao_seq OWNED BY public.solicitacoes_adocao.id_solicitacao;


--
-- TOC entry 4861 (class 2604 OID 16434)
-- Name: solicitacoes_adocao id_solicitacao; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.solicitacoes_adocao ALTER COLUMN id_solicitacao SET DEFAULT nextval('public.solicitacoes_adocao_id_solicitacao_seq'::regclass);


--
-- TOC entry 4875 (class 2606 OID 16474)
-- Name: animais animais_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.animais
    ADD CONSTRAINT animais_pkey PRIMARY KEY (id);


--
-- TOC entry 4873 (class 2606 OID 16450)
-- Name: solicitacoes_adocao solicitacoes_adocao_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.solicitacoes_adocao
    ADD CONSTRAINT solicitacoes_adocao_pkey PRIMARY KEY (id_solicitacao);


--
-- TOC entry 4876 (class 2606 OID 16481)
-- Name: solicitacoes_adocao fk_solicitacao_animal; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.solicitacoes_adocao
    ADD CONSTRAINT fk_solicitacao_animal FOREIGN KEY (id_animal) REFERENCES public.animais(id) ON DELETE RESTRICT;


-- Completed on 2026-12-02 16:13:19

--
-- PostgreSQL database dump complete
--

\unrestrict 03Uedx02qpL1sYe9OIhrIIM588UbBL0GbXgpn2gPIQvOecv0KI9NUMzaFHYaRli

