--
-- PostgreSQL database dump
--

-- Dumped from database version 13.23
-- Dumped by pg_dump version 16.4

-- Started on 2026-01-24 13:33:59 +08

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

DROP DATABASE IF EXISTS techfest;
--
-- TOC entry 4030 (class 1262 OID 20646)
-- Name: techfest; Type: DATABASE; Schema: -; Owner: techfestuser
--

CREATE DATABASE techfest WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.UTF-8';


ALTER DATABASE techfest OWNER TO techfestuser;

\connect techfest

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 4031 (class 0 OID 0)
-- Dependencies: 4030
-- Name: DATABASE techfest; Type: COMMENT; Schema: -; Owner: techfestuser
--

COMMENT ON DATABASE techfest IS 'NTU Techfest 2026 Team 84';


--
-- TOC entry 6 (class 2615 OID 20647)
-- Name: auth; Type: SCHEMA; Schema: -; Owner: techfestuser
--

CREATE SCHEMA auth;


ALTER SCHEMA auth OWNER TO techfestuser;

--
-- TOC entry 4 (class 2615 OID 2200)
-- Name: public; Type: SCHEMA; Schema: -; Owner: postgres
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 204 (class 1259 OID 20660)
-- Name: refresh_token; Type: TABLE; Schema: auth; Owner: techfestuser
--

CREATE TABLE auth.refresh_token (
    id integer NOT NULL,
    user_id integer NOT NULL,
    token text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    expires_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE auth.refresh_token OWNER TO techfestuser;

--
-- TOC entry 203 (class 1259 OID 20658)
-- Name: refresh_token_id_seq; Type: SEQUENCE; Schema: auth; Owner: techfestuser
--

ALTER TABLE auth.refresh_token ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME auth.refresh_token_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 206 (class 1259 OID 20677)
-- Name: role; Type: TABLE; Schema: auth; Owner: techfestuser
--

CREATE TABLE auth.role (
    id integer NOT NULL,
    code character varying(64) NOT NULL,
    friendly_name character varying(255) NOT NULL
);


ALTER TABLE auth.role OWNER TO techfestuser;

--
-- TOC entry 205 (class 1259 OID 20675)
-- Name: role_id_seq; Type: SEQUENCE; Schema: auth; Owner: techfestuser
--

ALTER TABLE auth.role ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME auth.role_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 202 (class 1259 OID 20650)
-- Name: user; Type: TABLE; Schema: auth; Owner: techfestuser
--

CREATE TABLE auth."user" (
    id integer NOT NULL,
    email character varying(255) NOT NULL,
    password_hash character varying(1024) NOT NULL,
    is_enabled boolean NOT NULL,
    full_name character varying(1024) NOT NULL
);


ALTER TABLE auth."user" OWNER TO techfestuser;

--
-- TOC entry 201 (class 1259 OID 20648)
-- Name: user_id_seq; Type: SEQUENCE; Schema: auth; Owner: techfestuser
--

ALTER TABLE auth."user" ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME auth.user_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 207 (class 1259 OID 20687)
-- Name: user_role; Type: TABLE; Schema: auth; Owner: techfestuser
--

CREATE TABLE auth.user_role (
    user_id integer NOT NULL,
    role_id integer NOT NULL
);


ALTER TABLE auth.user_role OWNER TO techfestuser;

--
-- TOC entry 4021 (class 0 OID 20660)
-- Dependencies: 204
-- Data for Name: refresh_token; Type: TABLE DATA; Schema: auth; Owner: techfestuser
--



--
-- TOC entry 4023 (class 0 OID 20677)
-- Dependencies: 206
-- Data for Name: role; Type: TABLE DATA; Schema: auth; Owner: techfestuser
--

INSERT INTO auth.role OVERRIDING SYSTEM VALUE VALUES (1, 'admin', 'Administrator');
INSERT INTO auth.role OVERRIDING SYSTEM VALUE VALUES (2, 'member', 'Member');


--
-- TOC entry 4019 (class 0 OID 20650)
-- Dependencies: 202
-- Data for Name: user; Type: TABLE DATA; Schema: auth; Owner: techfestuser
--



--
-- TOC entry 4024 (class 0 OID 20687)
-- Dependencies: 207
-- Data for Name: user_role; Type: TABLE DATA; Schema: auth; Owner: techfestuser
--



--
-- TOC entry 4033 (class 0 OID 0)
-- Dependencies: 203
-- Name: refresh_token_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: techfestuser
--

SELECT pg_catalog.setval('auth.refresh_token_id_seq', 1, false);


--
-- TOC entry 4034 (class 0 OID 0)
-- Dependencies: 205
-- Name: role_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: techfestuser
--

SELECT pg_catalog.setval('auth.role_id_seq', 2, true);


--
-- TOC entry 4035 (class 0 OID 0)
-- Dependencies: 201
-- Name: user_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: techfestuser
--

SELECT pg_catalog.setval('auth.user_id_seq', 1, false);


--
-- TOC entry 3880 (class 2606 OID 20669)
-- Name: refresh_token refresh_token_pkey; Type: CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.refresh_token
    ADD CONSTRAINT refresh_token_pkey PRIMARY KEY (id);


--
-- TOC entry 3882 (class 2606 OID 20681)
-- Name: role role_pkey; Type: CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.role
    ADD CONSTRAINT role_pkey PRIMARY KEY (id);


--
-- TOC entry 3878 (class 2606 OID 20657)
-- Name: user user_pkey; Type: CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth."user"
    ADD CONSTRAINT user_pkey PRIMARY KEY (id);


--
-- TOC entry 3884 (class 2606 OID 20691)
-- Name: user_role user_role_pkey; Type: CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.user_role
    ADD CONSTRAINT user_role_pkey PRIMARY KEY (user_id, role_id);


--
-- TOC entry 3885 (class 2606 OID 20670)
-- Name: refresh_token refresh_token_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.refresh_token
    ADD CONSTRAINT refresh_token_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth."user"(id);


--
-- TOC entry 3886 (class 2606 OID 20697)
-- Name: user_role user_role_role_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.user_role
    ADD CONSTRAINT user_role_role_id_fkey FOREIGN KEY (role_id) REFERENCES auth.role(id);


--
-- TOC entry 3887 (class 2606 OID 20692)
-- Name: user_role user_role_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.user_role
    ADD CONSTRAINT user_role_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth."user"(id);


--
-- TOC entry 4032 (class 0 OID 0)
-- Dependencies: 4
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: postgres
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;
GRANT ALL ON SCHEMA public TO PUBLIC;


-- Completed on 2026-01-24 13:34:00 +08

--
-- PostgreSQL database dump complete
--

