--
-- PostgreSQL database dump
--

-- Dumped from database version 13.23
-- Dumped by pg_dump version 16.4

-- Started on 2026-01-25 03:33:42 +08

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
-- TOC entry 214 (class 1259 OID 20759)
-- Name: application; Type: TABLE; Schema: public; Owner: techfestuser
--

CREATE TABLE public.application (
    user_id integer NOT NULL,
    job_id integer NOT NULL,
    "timestamp" timestamp with time zone NOT NULL,
    status boolean,
    interview_dt timestamp with time zone
);


ALTER TABLE public.application OWNER TO techfestuser;

--
-- TOC entry 213 (class 1259 OID 20724)
-- Name: employment_type; Type: TABLE; Schema: public; Owner: techfestuser
--

CREATE TABLE public.employment_type (
    id integer NOT NULL,
    name text NOT NULL
);


ALTER TABLE public.employment_type OWNER TO techfestuser;

--
-- TOC entry 212 (class 1259 OID 20722)
-- Name: employment_type_id_seq; Type: SEQUENCE; Schema: public; Owner: techfestuser
--

ALTER TABLE public.employment_type ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.employment_type_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 209 (class 1259 OID 20704)
-- Name: job; Type: TABLE; Schema: public; Owner: techfestuser
--

CREATE TABLE public.job (
    id integer NOT NULL,
    title text NOT NULL,
    company text NOT NULL,
    location character varying(1024) NOT NULL,
    posted_at date,
    workplace_model_id integer,
    employment_type_id integer,
    salary_desc text,
    description text NOT NULL,
    url text NOT NULL,
    ext_job_id text,
    job_level text,
    experience_years integer,
    category text,
    salary_lower integer NOT NULL,
    salary_upper integer NOT NULL,
    application_count integer,
    closing_date date
);


ALTER TABLE public.job OWNER TO techfestuser;

--
-- TOC entry 208 (class 1259 OID 20702)
-- Name: job_id_seq; Type: SEQUENCE; Schema: public; Owner: techfestuser
--

ALTER TABLE public.job ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.job_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 218 (class 1259 OID 20816)
-- Name: job_requirement_user; Type: TABLE; Schema: public; Owner: techfestuser
--

CREATE TABLE public.job_requirement_user (
    job_requirement_id integer NOT NULL,
    is_meet_requirement boolean NOT NULL,
    "timestamp" timestamp with time zone NOT NULL,
    user_id integer NOT NULL
);


ALTER TABLE public.job_requirement_user OWNER TO techfestuser;

--
-- TOC entry 217 (class 1259 OID 20791)
-- Name: job_requirements; Type: TABLE; Schema: public; Owner: techfestuser
--

CREATE TABLE public.job_requirements (
    id integer NOT NULL,
    job_id integer NOT NULL,
    description text NOT NULL,
    "timestamp" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.job_requirements OWNER TO techfestuser;

--
-- TOC entry 216 (class 1259 OID 20789)
-- Name: job_requirements_id_seq; Type: SEQUENCE; Schema: public; Owner: techfestuser
--

ALTER TABLE public.job_requirements ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.job_requirements_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 215 (class 1259 OID 20774)
-- Name: user_job_scoring; Type: TABLE; Schema: public; Owner: techfestuser
--

CREATE TABLE public.user_job_scoring (
    user_id integer NOT NULL,
    job_id integer NOT NULL,
    match_score integer NOT NULL,
    hire_score integer NOT NULL,
    interest_score integer NOT NULL,
    "timestamp" timestamp with time zone NOT NULL
);


ALTER TABLE public.user_job_scoring OWNER TO techfestuser;

--
-- TOC entry 211 (class 1259 OID 20714)
-- Name: workplace_model; Type: TABLE; Schema: public; Owner: techfestuser
--

CREATE TABLE public.workplace_model (
    id integer NOT NULL,
    name text NOT NULL
);


ALTER TABLE public.workplace_model OWNER TO techfestuser;

--
-- TOC entry 210 (class 1259 OID 20712)
-- Name: workplace_model_id_seq; Type: SEQUENCE; Schema: public; Owner: techfestuser
--

ALTER TABLE public.workplace_model ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.workplace_model_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 4085 (class 0 OID 20660)
-- Dependencies: 204
-- Data for Name: refresh_token; Type: TABLE DATA; Schema: auth; Owner: techfestuser
--

COPY auth.refresh_token (id, user_id, token, created_at, expires_at) FROM stdin;
1	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNDU3MDEsImV4cCI6MTc2OTg1MDUwMX0.-krVyFdV4iQGUlUiGH49H3faUA5nz72w8gSAa2WHgdY	2026-01-24 17:08:21.196423+08	2026-01-31 17:08:21.440628+08
2	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNDU3MjIsImV4cCI6MTc2OTg1MDUyMn0.W_t0qgcbjCYWWp4pt3zzOwmM_xnK1np26cEk-LbN6rs	2026-01-24 17:08:41.810051+08	2026-01-31 17:08:42.064008+08
3	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNDYwODUsImV4cCI6MTc2OTg1MDg4NX0.eVEF70iW2FO95fuX0sKN1ZyhklehFZs5iNx4oljGrFI	2026-01-24 17:14:45.533484+08	2026-01-31 17:14:45.770527+08
4	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNDg2NDYsImV4cCI6MTc2OTg1MzQ0Nn0.0c78oHG9bs2X84mwx0qa-XfMI9RBQCxbSUd8y6gs2zY	2026-01-24 17:57:25.776588+08	2026-01-31 17:57:26.011531+08
5	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNTU5OTksImV4cCI6MTc2OTg2MDc5OX0.i1U6w5EFZkdN9SOvEZoSiCR_U8sr42BS9Mb2D4kI7mo	2026-01-24 19:59:57.5651+08	2026-01-31 19:59:59.095925+08
6	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNTYxODcsImV4cCI6MTc2OTg2MDk4N30.2AZg2MuIaKeEuCmHLfO8Wd4DDxxdn7aCoaqew0hRmOM	2026-01-24 20:03:05.399728+08	2026-01-31 20:03:07.338994+08
7	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNTYxOTAsImV4cCI6MTc2OTg2MDk5MH0.hg96JLO4CWlnWnIAdVkXEckPU7Ui9IRykC7iJ5S7JKg	2026-01-24 20:03:10.429721+08	2026-01-31 20:03:10.718402+08
8	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNTYzMTMsImV4cCI6MTc2OTg2MTExM30.2WGRDwbedlG6kOEfEqjATv6JaCZ6Z-B7x3z9fD1soyg	2026-01-24 20:05:12.658718+08	2026-01-31 20:05:13.026995+08
9	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNTk5OTgsImV4cCI6MTc2OTg2NDc5OH0.QTFdMGHUWoOxj9kWSwv0xTyKLethgtmDdBRsm6z1Aso	2026-01-24 21:06:37.220426+08	2026-01-31 21:06:38.667215+08
10	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNjExODIsImV4cCI6MTc2OTg2NTk4Mn0.Q99y32WSE4o3FpivKGS1zjMRe0emE1BfZdWV3xT-O18	2026-01-24 21:26:21.381633+08	2026-01-31 21:26:22.416454+08
11	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNjEzODQsImV4cCI6MTc2OTg2NjE4NH0.HRuSFxptx2pN-YwbYCIKgSukbHHCt_yMuZ1MPtYHPA4	2026-01-24 21:29:43.608+08	2026-01-31 21:29:44.040622+08
12	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNjI2OTIsImV4cCI6MTc2OTg2NzQ5Mn0.HGmLArj50IdntBbxDz81RKg3d6Pngy52KL01XygVFdU	2026-01-24 21:51:32.222852+08	2026-01-31 21:51:32.875018+08
13	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNjI3NDYsImV4cCI6MTc2OTg2NzU0Nn0.9BsRxcQtSRFP-C9BIpcJ61LL5zgjECl_NjBaiBiHFPc	2026-01-24 21:52:24.714691+08	2026-01-31 21:52:26.140148+08
14	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNjI5NTEsImV4cCI6MTc2OTg2Nzc1MX0.L7s-4nI31C4R7ThbptW20cI7CfL2FA7ZR0-ANQOx5jA	2026-01-24 21:55:51.594585+08	2026-01-31 21:55:51.844771+08
15	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNjU2NDEsImV4cCI6MTc2OTg3MDQ0MX0.vQk75wyCWH9NQ6gekmXEvmnoyZ4jSZMi-LruaWVtE74	2026-01-24 22:40:41.595917+08	2026-01-31 22:40:41.251948+08
16	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNjU3ODcsImV4cCI6MTc2OTg3MDU4N30.2Bg3tSoUR94mRLKaAl41pV8BEFA7bGrLtjIXEFwqxkg	2026-01-24 22:43:08.201233+08	2026-01-31 22:43:07.275089+08
17	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNjc4NTIsImV4cCI6MTc2OTg3MjY1Mn0.7BEdjVdfAocrhbRTcJrKi0lPEDtDU12bLJoXfsO72fE	2026-01-24 23:17:33.681154+08	2026-01-31 23:17:32.792822+08
18	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzAwNjgsImV4cCI6MTc2OTg3NDg2OH0.Z8go1oU5ydQ88yX-F5hD98G_S_HpsD_t4x6Yo4gfw9E	2026-01-24 23:54:28.614177+08	2026-01-31 23:54:28.86759+08
19	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzAxNDMsImV4cCI6MTc2OTg3NDk0M30.BiIVGEkNMuqJMKFapsXZdQjjNuLahGDFc9fwChDF9Ls	2026-01-24 23:55:41.338977+08	2026-01-31 23:55:43.362578+08
20	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzAxNjcsImV4cCI6MTc2OTg3NDk2N30.7OpeNXGTN_adO-GW6u1teSzmSsirGHJWtTMObXhvyEU	2026-01-24 23:56:09.146363+08	2026-01-31 23:56:07.084783+08
21	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzAyMjUsImV4cCI6MTc2OTg3NTAyNX0.sM26ytdrzcvBrpQEBA5abXOqugyjKhPK9ad21r4zOBM	2026-01-24 23:57:06.228746+08	2026-01-31 23:57:05.622163+08
22	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzA5MjcsImV4cCI6MTc2OTg3NTcyN30.cc5AsLbVUczqry1xbdSYZYLq9U2SaK-PB6F8ct1W5Fo	2026-01-25 00:08:47.558386+08	2026-02-01 00:08:47.798974+08
23	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzIxMjksImV4cCI6MTc2OTg3NjkyOX0.fcioonUXFQq0AW5-R60CuRRLtbkvxXndERz_6kJd9W8	2026-01-25 00:28:49.477825+08	2026-02-01 00:28:49.733551+08
24	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzUwODgsImV4cCI6MTc2OTg3OTg4OH0.hiQUBOPyZ6eZUtaCdyFgxSNbtm0dsrsLxH_ZcQYKn10	2026-01-25 01:18:08.74009+08	2026-02-01 01:18:08.977758+08
25	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzU2MDEsImV4cCI6MTc2OTg4MDQwMX0.pdneSmQ_ypzppMJKg6bHaq7nsLfB-HmKFEUlzuEum4I	2026-01-25 01:26:39.983743+08	2026-02-01 01:26:41.155505+08
26	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzU2MTMsImV4cCI6MTc2OTg4MDQxM30.rWbevHojAPnLE3GiFJs9aZda2Tzb1hs5krYB8eep6Ac	2026-01-25 01:26:52.781091+08	2026-02-01 01:26:53.179676+08
27	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzU2OTcsImV4cCI6MTc2OTg4MDQ5N30.yvJtyIHPLGh0wJ3Dg6jEvf0yZb4wFR2b8r2HZWVUfa4	2026-01-25 01:28:16.172829+08	2026-02-01 01:28:17.612088+08
28	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzY5MjEsImV4cCI6MTc2OTg4MTcyMX0.qJdqAq10LqLH3rsrpXdsK2ur20FTvPrnsJ_38Evu_e0	2026-01-25 01:48:42.215381+08	2026-02-01 01:48:41.961136+08
29	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzY5OTAsImV4cCI6MTc2OTg4MTc5MH0.DdkDGn6yRLETPyXzOIOynQwiSAdYoKr24cJrILlnatI	2026-01-25 01:49:50.54914+08	2026-02-01 01:49:50.626389+08
30	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzcwNzIsImV4cCI6MTc2OTg4MTg3Mn0.rL5ORQmrBl-9Q__G9374x6vkiCOcQAOFxagrvIeQOb0	2026-01-25 01:51:13.602017+08	2026-02-01 01:51:12.549389+08
31	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzczNjcsImV4cCI6MTc2OTg4MjE2N30.SXmpymOg7jnYsF_AjssjDelp43Fk6IhElBZdAXXhxYo	2026-01-25 01:56:06.143173+08	2026-02-01 01:56:07.222761+08
32	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyNzk4OTUsImV4cCI6MTc2OTg4NDY5NX0.2--dqZECNQeg2Tj6JzXwfhoLQdVL8dfN89sNtYdZn5c	2026-01-25 02:38:16.265252+08	2026-02-01 02:38:15.945811+08
33	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJhc2hsMDAzM0BlLm50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyODA5MTQsImV4cCI6MTc2OTg4NTcxNH0.dgu5iLNUygYvxsGndDfCkLun7MQATBPhDUsHJb1tdTY	2026-01-25 02:55:16.61714+08	2026-02-01 02:55:14.619048+08
34	1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJ0ZWNoZmVzdDg0QG50dS5lZHUuc2ciLCJyb2xlcyI6WyJhZG1pbiIsIm1lbWJlciJdLCJpYXQiOjE3NjkyODE1MzMsImV4cCI6MTc2OTg4NjMzM30.PFkT0wRcMU5alGMwva964UU9hjpnp66HYhOO-0SzXJo	2026-01-25 03:05:31.442355+08	2026-02-01 03:05:33.218021+08
\.


--
-- TOC entry 4087 (class 0 OID 20677)
-- Dependencies: 206
-- Data for Name: role; Type: TABLE DATA; Schema: auth; Owner: techfestuser
--

COPY auth.role (id, code, friendly_name) FROM stdin;
1	admin	Administrator
2	member	Member
\.


--
-- TOC entry 4083 (class 0 OID 20650)
-- Dependencies: 202
-- Data for Name: user; Type: TABLE DATA; Schema: auth; Owner: techfestuser
--

COPY auth."user" (id, email, password_hash, is_enabled, full_name) FROM stdin;
2	NINA0007@e.ntu.edu.sg	$2b$12$k4U2dAjlrt.CO0wAMhesbeGW.HPtIJAjqB.6QyoSCnu8QSS4ETqxa	t	Test Account
3	shagunrj19@gmail.com	$2b$12$Fjph6CgK5nd2a4QIax.r.eM/7LFMIrfXGqbDHbg8txiNdefkVf5Gm	t	Shagun Rajput
1	techfest84@ntu.edu.sg	$2b$12$gcPyhFgATgMAaxORMY4/5e8HMhUtFqDwLQPanSwiYjv4dKQjehuUq	t	Ashlee
\.


--
-- TOC entry 4088 (class 0 OID 20687)
-- Dependencies: 207
-- Data for Name: user_role; Type: TABLE DATA; Schema: auth; Owner: techfestuser
--

COPY auth.user_role (user_id, role_id) FROM stdin;
1	1
1	2
3	2
2	2
\.


--
-- TOC entry 4095 (class 0 OID 20759)
-- Dependencies: 214
-- Data for Name: application; Type: TABLE DATA; Schema: public; Owner: techfestuser
--

COPY public.application (user_id, job_id, "timestamp", status, interview_dt) FROM stdin;
1	1	2026-01-24 17:08:53.808851+08	t	2026-01-25 18:00:00+08
\.


--
-- TOC entry 4094 (class 0 OID 20724)
-- Dependencies: 213
-- Data for Name: employment_type; Type: TABLE DATA; Schema: public; Owner: techfestuser
--

COPY public.employment_type (id, name) FROM stdin;
1	Contract
2	Contract, Full Time
3	Full Time
4	Internship/Attachment
5	Permanent
6	Permanent, Full Time
7	Temporary, Contract, Permanent, Full Time
\.


--
-- TOC entry 4090 (class 0 OID 20704)
-- Dependencies: 209
-- Data for Name: job; Type: TABLE DATA; Schema: public; Owner: techfestuser
--

COPY public.job (id, title, company, location, posted_at, workplace_model_id, employment_type_id, salary_desc, description, url, ext_job_id, job_level, experience_years, category, salary_lower, salary_upper, application_count, closing_date) FROM stdin;
2	Senior Software Engineer	CIELO TALENT PTE. LTD.	1 YISHUN AVENUE 7 768923	2026-01-19	\N	6	$8,000to$12,000Monthly	Job Description We are seeking a highly skilled and motivated Senior Software Engineer to join our LC/MS R&D team. In this role, you will play a pivotal part in accelerating the development and refinement of our next-generation LC/MS instrumentation. You will architect, design, and implement software solutions for a range of spectrometers, and contribute to the development of our Tune Calibration Diagnostics platform. You’ll collaborate with a dynamic, cross-functional team of software developers, architects, scientists, engineers, and product marketing professionals to deliver innovative software applications and services that support analytical instruments used by global customers in life sciences and applied markets. Key Responsibilities Apply advanced computer science and programming expertise to solve real-world challenges in analytical and life science domains. Design, implement, and deploy efficient, robust software modules with new features, adhering to best practices in architecture and coding. Engage in hands-on development activities including coding, unit testing, integration testing, and peer reviews. Lead and participate in design review sessions; clearly present and demo your work to internal stakeholders. Collaborate with front-end developers to ensure seamless integration across the software stack. Work within an Agile development environment, contributing to sprint planning, retrospectives, and continuous improvement. Help define and uphold high standards for design and coding practices in partnership with architects and technical leaders. Qualifications Bachelor Degree in Computer Engineering, Analytical Chemistry, Electrical Engineering, or equivalent professional experience. Over 5 years of experience in software development, including multiple years dedicated to designing and implementing software solutions for instrument control. Proficiency in C, C#, and .NET within the Microsoft development ecosystem. Proficiency with object-oriented programming and design patterns in C#. Experience with projects involving real-time systems, multi-threading, and user experience considerations. Experience with WPF and MVVM design is advantageous. Experience with software localization, regulated/audited environments, chromatographic data systems is considered an asset. Background in mass spectrometry, data acquisition, data analysis, medical or instrumentation products is beneficial. Experience with Python and machine learning is a plus. Strong foundation in software architecture, algorithm design, data structures, modularity, and maintainability. Excellent communication skills with the ability to clearly articulate technical concepts. Must be available to work on-site.	https://www.mycareersfuture.gov.sg/job/manufacturing/senior-software-engineer-cielo-talent-3e8bf4491e0eae5e93db4ffaecbe3848?source=MCF&event=Search	MCF-2026-0110417	Non-executive	5	Manufacturing, Sciences / Laboratory / R&D	8000	12000	1	2026-02-18
3	Software Engineer	VIRTUSA SINGAPORE PRIVATE LIMITED	ESR BIZPARK @ CHANGI, 8 CHANGI BUSINESS PARK AVENUE 1 486018	2026-01-16	\N	3	$9,000to$16,000Monthly	Solution Architect Responsibilities  Own the end-to-end system architecture and ensure detailed designs and implementations align with the Customer’s Enterprise Architecture and technology standards.  Translate complex business and non-functional requirements (including resiliency, scalability, security, and integration needs) into clear, actionable technical and architectural specifications.  Design, document, and govern architecture blueprints across business, application, data, and ICT domains using appropriate architectural frameworks and models.  Propose, evaluate, and recommend products, platforms, and solutions aligned with the Agency’s Enterprise Architecture, cloud strategy, SG Tech Stack, and legacy modernization initiatives.  Lead solution design for enterprise and cloud-based systems, including Salesforce platforms and third-party / cross-platform integrations.  Review system designs, source code, and technical solutions throughout the software development lifecycle to ensure quality, performance, security, and compliance with standards.  Collaborate with business stakeholders, developers, and vendors to break down complex business requirements into detailed technical designs and implementation plans. Experience and Skills Required  Degree or Diploma in any discipline.  Proven experience as a Technical Lead and/or Solution/System Architect, with strong background in system design, performance tuning, prototyping, and system maintenance.  Hands-on experience across full project development life cycles (SDLC).  Strong ability to evaluate and recommend suitable technologies aligned with the Customer’s technology directions (e.g. cloud adoption, enterprise architecture, legacy system modernization, SG Tech Stack).  Experience in designing and implementing .NET and/or J2EE applications, with excellent data modelling and SQL skills.  Solid understanding of server-side .NET and/or Java development, Service- Oriented Architecture (SOA), web services, and public-facing web applications / e- services. Key Client-Focused Skillsets  Hands-on experience with Salesforce Service Cloud / PSS and Marketing Cloud.  Strong expertise in Salesforce OmniStudio, Apex, and Platform API development.  Experience designing and implementing Marketing Cloud solutions,strong understanding of Marketing Cloud integrations,  Experience with third-party system integration using APIs, web services, or middleware platforms (advantage).  Proven ability to translate and decompose complex business requirements into clear, structured technical specifications and solution designs.  Strong analytical and problem-solving skills, with the ability to think creatively and propose innovative, “out-of-the-box” solutions. Additional Competencies  Strong technical judgment with the ability to select optimal solutions for complex technical challenges.  Results-driven and customer-oriented mindset.  Strong organisational, leadership, and stakeholder management skills.  Excellent verbal and written communication skills, with the ability to articulate architectural decisions and influence stakeholders at all levels.	https://www.mycareersfuture.gov.sg/job/information-technology/software-engineer-virtusa-singapore-93620e4b3c1efd04e874b9da620f01ef?source=MCF&event=Search	MCF-2026-0098864	Professional	9	Information Technology	9000	16000	13	2026-01-30
4	Lead Software Engineer	IKAS INTERNATIONAL (ASIA) PTE. LTD.	Islandwide	2026-01-15	\N	6	$12,000to$18,000Monthly	As a Lead Software Engineer, you’ll shape technical strategy, and drive the design and delivery of impactful products. You’ll work in an environment that feels like a modern product company: agile, collaborative, and focused on outcomes. What You’ll Be Doing Partner with stakeholders to prioritize work and manage delivery roadmaps Build long-term technical plans that support evolving product and infrastructure needs Collaborate cross-functionally to ensure quality, reliability, and security Lead initiatives that improve engineering effectiveness and drive impact Champion tools and practices that foster a strong engineering culture Build and scale high-availability software systems What We’re Looking For Minimum 8-10 years of full stack experience Proficiency in modern full-stack technologies — ideally React/Next.js and Java/TypeScript/Go Strong technical leadership and the soft skills that build trust and alignment Passion for engineering excellence and thoughtful software craftsmanship Motivation to create public impact through technology Proven ability to guide teams toward shared goals and outcomes Experience leading/mentoring developers and supporting their growth For more information you can contact Norean Tan at norean.tan@sanderson-ikas.sg We regret to inform you that only shortlisted candidates will be notified / contacted. EA Registration No.: R1434118 - Tan Lee Ying, Norean iKas International (Asia) Pte Ltd ROC No.: 200914065E | EA License No.: 16S8086	https://www.mycareersfuture.gov.sg/job/information-technology/lead-software-engineer-ikas-international-4dd6a5b7e4e4d0f09437616be0f7b85f?source=MCF&event=Search	MCF-2026-0092713	Manager	8	Information Technology, Others	12000	18000	8	2026-02-14
5	Software Engineer	PARADIGM CONNECT ASIA PTE. LTD.	71 ROBINSON, 71 ROBINSON ROAD 068895	2026-01-16	\N	3	$20,000to$20,000Monthly	Responsibilities a) Protocol Development: Design and implement a decentralized protocol for crypto derivatives trading, including developing, testing, and deploying backend systems and smart contracts. b) API and SDK Development: Design and develop APIs and SDKs to support robust trade execution services. c) System Monitoring:Own monitoring, alarming, analytics, and reporting for all services you build, ensuring they meet high performance and responsiveness standards. d) Effective Communication: Collaborate and communicate requirements effectively within and across teams to ensure alignment on project goals. Requirements a) Proven Experience: Minimum 5 years of backend engineering experience. Ideally from ideation to launch within a strong engineering team. b) Technical Expertise: In-depth knowledge and hands-on experience with modern programming languages like Javascript, Python, Golang, Java, C++. Proficiency in basic cryptography and experience with Solidity for creating upgradeable smart contracts. c) Blockchain Proficiency: Hands-on experience building on blockchain platforms, comfortable with cloud-native AWS infrastructure and/or Kubernetes. d) Cryptocurrency Knowledge: Deep understanding of the cryptocurrency ecosystem and underlying technologies like blockchain, PoW, PoS, and L1/L2 technologies. e) Innovative Mindset: Interest in ZK-Rollups and cutting-edge blockchain technologies.	https://www.mycareersfuture.gov.sg/job/others/software-engineer-paradigm-connect-asia-1b1e3125136191d083edbef30792a773?source=MCF&event=Search	MCF-2026-0099235	Professional	5	Others	20000	20000	9	2026-01-30
6	Senior Engineer – Software Engineering Solutions, Quantum Key Distribution	SES WORLD SKIES SINGAPORE PTE. LTD.	111 SOMERSET, 111 SOMERSET ROAD 238164	2026-01-16	\N	6	$10,000to$15,970Monthly	ROLE DESCRIPTION SUMMARY We are seeking a senior software engineer with experience in the domain of Quantum Key Distribution, to join our team in Singapore. The person will be responsible for leading a small team of engineers locally and liaise with the team in Luxembourg. Coordination of local activities and interaction with the local space agency. Mentor and lead the development of software as part of the QKD strategy of SES. Focus on KMS and QKD enable KMS implementations. PRIMARY RESPONSIBILITIES / KEY RESULT AREAS Ensure technical coordination role in Singapore to make sure SES area of responsibilities are represented Direct access and interface to IMDA Coordinate with SpeQtral technical team Start an investigation on cooperation with the student to support the project Prime interface with the SES Luxembourg Quantum Safe team Lead automation and integration activities of multifaced receivers Lead the software part of the project, namely Automated operation, multi-mission / multi-protocol KMS, Quantum SDN for service key routing and orchestration Manage the interface with SpeQtral / local contractors / Support Singapore BD team during customer engagement with respect to technical aspects COMPETENCIES  Minimum 7 years of relevant professional experience in Software Design and Analysis  Knowledge of Quantum communication and Quantum Security domain, with focus and hands on experience on Quantum Key Distribution and relevant technologies.  Knowledge of the following programming languages, C++, Python and/or Java  Hands on experience coding simulators/emulators for space components  Knowledge of space domain and understanding of deploying non terrestrial software and hardware  Knowledge of Embedded Operating systems and real time operating systems.  Knowledge of source control systems and specifically usage of Git  Knowledge of software development lifecycle best practices QUALIFICATIONS & EXPERIENCE  Master’s degree in computer engineering or software engineering or like field (a combination of experience and education will be considered)  At least 5 years of working experience, with focus on QKD technologies, with focus on non-terrestrial QKD technologies  Work in a team and manage the work distribution of team members  Knowledge of Agile/SCRUM or any other iterative methodology for software delivery  Working on a multicultural environment  Knowledge of English is mandatory  Open to travelling in case of requirement of the projects involved Candidates who relocate in to Singapore for the role will be eligible for a housing allowance as per our company policy.	https://www.mycareersfuture.gov.sg/job/engineering/senior-engineer-%E2%80%93-software-engineering-solutions-quantum-key-distribution-ses-world-skies-singapore-16f0d7d17cac5d8c19be7ecd5558e747?source=MCF&event=RecommendedJobJD	MCF-2025-1768824	Professional	5	Engineering	10000	15970	17	2026-02-15
7	Software Engineer	PRESTO LABS PTE. LTD.	CAPITASKY, 79 ROBINSON ROAD 068897	2026-01-09	\N	3	$8,000to$15,000Monthly	Responsibilities Implement high-performance components for market data processing, order management, and strategy execution. Optimise latency, throughput, and reliability of all trading-critical services. Work closely with quantitative researchers and traders to productionize research models and algorithms. Define and enforce coding standards, architectural guidelines, and development best practices. Qualifications Minimum Qualifications Strong software engineering background with hands-on experience in real-time, low-latency systems. Proficiency in Linux systems programming, performance tuning, and concurrency/multithreading. Preferred Qualifications Advanced degree in Engineering, Mathematics, Computer Science, or a related field. Work conditions Highly competitive salary. Group Medical & Dental Insurance for all employees and their dependents. Meal Allowance during work hours.	https://www.mycareersfuture.gov.sg/job/engineering/software-engineer-presto-labs-7fad37db8620a10b0e4f7f91585848c7?source=MCF&event=RecommendedJobJD	MCF-2026-0052416	Executive	2	Engineering	8000	15000	79	2026-01-23
8	Software Engineer	HYPOTENUSE TECHNOLOGIES PTE. LTD.	71 AYER RAJAH CRESCENT 139951	2026-01-11	\N	3	$4,000to$7,000Monthly	About us We’re building a new way for ecommerce brands to manage their product data and create content with it using AI—turning workflows that used to take months into days. On Hypotenuse AI, brands can store their product data, and have AI agents fill in missing details, edit their product images and write their content. Hypotenuse AI is impacting the entire ecommerce industry globally, with customers ranging from brands like Billabong and Crunchyroll to some of the largest department stores in US and Canada. We’re backed by top global investors like Y Combinator, January Capital and executives from Amazon, Shopback and other VCs/angels, and have an experienced team of hard-hitters with a background in AI research, ecommerce and top startups. Join us if you want to be part of the journey as we build a generational company reshaping AI & ecommerce! The role We’re looking for an experienced full stack engineer to join us as we scale and reshape how ecommerce brands work. We handle large amounts of data (millions of product records per customer), across many brands, and are constantly onboarding new customers fast—scaling up what we do is a key priority in this role. We don’t want code monkeys. In this role, you’ll be extremely hands on, spending the bulk of time rapidly building features, fixes and improvements, while working on a high level: scaling infra, architecting/designing new components and thinking about the product. Here are some examples of the types of problems that teammates in this role work on: designing and implementing a new image generation workflow and feature from start to end orchestrating and engineering context around AI models/LLMs to maximize performance (output quality, speed and reliability) optimizing database queries or frontend components to reduce generation time from X to Y rapidly shipping and iterating on new and core features scaling up our infrastructure to be able to handle high concurrency, high volume asynchronous jobs so it can handle a load of X in Y time influencing our current engineering practices and constantly improving them to increase dev speed, reduce bugs, improve code practices etc. You’ll work on features and applications that push the frontier of what’s possible today, setting the groundwork and solving problems from first principles to reshape how ecommerce brands work as an industry. To achieve that level of impact, we work intensely and move fast. Expect new features every few days. Expect hard work, long hours. Expect to build things that no one has done before. We thrive on speed and precision, coupled with a whole lot of new technology. Sound like you? We want engineers who can thrive in a startup; able to work in an extremely fast-paced environment, and can truly drive building features from scratch. We’re looking for engineers who: Own things end-to-end: we’re a startup. You aren’t here to just receive instructions. We want you to be a thinker and driver. Play a part in figuring out the features to build, the architecting of it, and driving it all the way to customer impact. Obsess over problems: if you love to dig deep into architecture and scaling issues, optimize queries, figuring out tricky bugs; if you obsess and have a constant curiosity to dig deep and learn, then we are your tribe. Are product minded: you think beyond just code. You understand the customer, problem statements, and are able to drive impact on a product-level. Bonus if you love interacting directly with users. Not all of the following are strict requirements, but experience and a strong foundation will help a long way: You've designed and built backend architectures (i.e. experience with AWS, designing APIs, components, database optimizations etc..), often needing to handle large amounts of data and concurrent or asynchronous jobs You're familiar with software engineering best practices (testing, logging/monitoring, deployments, event tracking etc..) and have worked with large codebases before Interest in AI (experience in AI and training AI models isn’t a requirement—you’ll learn a lot about that from our team here, but it is a bonus, and you need to have a strong interest and inclination for it) We're hiring across all experience levels — from fresh graduates to junior, senior, and lead software engineers. Note: this is an in-person role—only open to candidates in Singapore or those willing to relocate.	https://www.mycareersfuture.gov.sg/job/engineering/software-engineer-hypotenuse-technologies-e011d8bc79cc60419f21fec65bf39c38?source=MCF&event=SuggestedJob	MCF-2026-0062504	Fresh/entry level	0	Engineering, Information Technology	4000	7000	54	2026-02-10
30	EUC Engineer - Project management (Cluster Office)	SYNAPXE PTE. LTD.	1 NORTH BUONA VISTA LINK 139691	2025-12-23	\N	6	$6,000to$8,300Monthly	Position Summary: The EUC Engineer provides technical support to end users on various technical issues and problems relating to hardware and software. He/She responds, documents and resolves service tickets in a timely manner and according to Service Level Agreements. He/She creates new report templates and formats for new analysis. He/She interacts with cross functional teams, understands support requirement, performs ad-hoc root cause analysis, develops checklists for typical problems and defines methods for issue resolution and prevention. He/She understands the service level requirements and strives for continuous service improvement by providing quality technical support to end users. He/She is able to identify interdependencies when analysing problems and developing creative solutions. He/She is responds to provide cloud infrastructure support to users. He/She to perform cloud infrastructure monitoring, areas of improvement to help streamline operations, troubleshoot system issues and failures and find tuning systems to ensure optimal performance. Roles & Responsibilities: BAU Support: · Diagnosing and resolving hardware, software, and network issues for end-users. · VIP support · Level 3 support and handle vendor IT team. · Enhance on the BAU gaps with automation methodologies. System Management: · Maintaining and optimizing end-user devices, including computers, laptops, and mobile devices. · Periodical system support such as patching. · Oversee integration, compatibility and continuing operations of systems to ensure minimal disruption. Software Deployment and Management: · Installing, configuring, and updating software applications used by end-users. Security and Compliance: · Ensuring the security of end-user devices and data, implementing security policies and best practices. Project Implementation: · Participating in projects related to end-user computing, such as deploying new technologies or migrating to new platforms. · Liaise closely with vendors in project implementation, application testing, supporting application patches and upgrades in accordance with project methodologies and policies. · Proper keep tracks all projects schedule to ensure project on track. Reporting and Documentation: · Creating and maintaining documentation related to end-user computing, including knowledge base articles and procedures. · Provide monthly report and ensure all data accuracy · Monthly presentation to stake holders MDM Administration & Support: • Administer and maintain MDM platforms (e.g., Microsoft Intune, Jamf). • Configure and enforce device compliance policies, security settings, and application deployment. • Manage device enrollment (Supervised and Managed modes), provisioning, and de-provisioning. • Monitor MDM dashboards and generate reports on device compliance and health. Mobility Deployment: • Coordinate large-scale mobile device rollouts across clusters/agencies. • Ensure client installation and configuration on mobile endpoints. • Work with vendors and internal teams to ensure timely deployment and support. • Provide Level 2/3 support for mobile device issues, including OS updates, app issues, and connectivity. Security & Compliance: • Enforce mobile security policies (e.g., encryption, remote wipe, lost mode). • Support audit and compliance requirements related to mobile device usage. • Maintain documentation for MDM configurations, SOPs, and deployment guides. Stakeholder Engagement • Liaise with business units to understand mobility needs and provide technical guidance. • Conduct training and onboarding sessions for end-users on mobile device usage and policies. • Collaborate with cybersecurity, network, and application teams for integrated mobility solutions. Qualifications/ Requirements: Possess a Bachelor Degree in IT / computer engineering At least 4-5 years of experience in managing project management and IT operations and support, EUC and Application support in different agencies or government sectors At least 1-2 years of supervisory experience Able to handle high volume of users and VIP users Strong vendor and stakeholder management Have prior technical knowledge on End User Computing technologies, not limited to Desktop Endpoint Management, Win10 / 11 Security Patch Management, Asset Management, GPO policy management, Active Directory Administration, SCCM administration (plus point) Stationed or rotation around in hosipital/ Polyclinic/ Agencies sites, must be comfortable in travelling within Singapore	https://www.mycareersfuture.gov.sg/job/information-technology/euc-engineer-project-management-synapxe-41903ac4cf8d902b91c41b2df7bad988?source=MCF&event=SuggestedJob	MCF-2025-1969740	Professional	5	Information Technology	6000	8300	71	2026-01-22
31	Senior IT Engineer (Windows  / O365) - Immediate only	GMP TECHNOLOGIES (S) PTE LTD	Islandwide	2026-01-06	\N	6	$7,000to$8,500Monthly	Responsibilities: Provide local, regional and global operations and systems/applications administration support including backup, account management, workflow, log analysis, enterprise application support, troubleshooting and service optimization Support and manage IT services at multiple regional sites with other IT team members Develop business relationships and actively work with the Global IT team to ensure successful implementation and support of project efforts Support local and regional incidents, facilitate resolution in concert with the IT Service Desk, escalate priority issues as needed, provide proactive training on IT services, and resolve local issues that require on-site assistance. Work with local department managers and IT staff to analyze and resolve problems associated with technical issues, and recommend solutions for changing needs. Requirements: Degree in Information Technology, Computer Science or Engineering or equivalent. 5 to 8 years of experience supporting Information Technology server operation in Windows environment, preferably with ITSM experience Administration experience with Microsoft technologies (Office365, AD, Server, Client OS, SCCM, AutoPilot, VMWare, Windows Powershell), backup solutions, and Cisco networking configurations (ACL, Firewall). Cloud experience will be advantageous (AWS/ Azure) For more information, please visit to www.gmprecruit.com and search for Job Reference: QWV7V6Y9 We regret that only shortlisted candidates will be notified. GMP Technologies (S) Pte Ltd | EA Licence: 11C3793 | Tang Lee Ling | Registration No: R1106845 This is in partnership with the Employment and Employability Institute Pte Ltd ( e2i ). e2i is the empowering network for workers and employers seeking employment and employability solutions. e2i serves as a bridge between workers and employers, connecting with workers to offer job security through job-matching, career guidance and skills upgrading services, and partnering employers to address their manpower needs through recruitment, training, and job redesign solutions. e2i is a tripartite initiative of the National Trades Union Congress set up to support nation-wide manpower and skills upgrading initiatives. By applying for this role, you consent to GMP Technologies (S) Pte Ltd s PDPA and e2i s PDPA.	https://www.mycareersfuture.gov.sg/job/information-technology/senior-engineer-immediate-gmp-technologies-83647d6a803685cab8d3007898908f62?source=MCF&event=SuggestedJob	MCF-2025-1863454	Executive	8	Information Technology	7000	8500	73	2026-02-05
9	Software Developer	AUGMENTUS PTE. LTD.	THE CHADWICK, 81 SCIENCE PARK DRIVE 118257	2026-01-09	\N	3	$4,000to$6,500Monthly	What we do Augmentus is a leading provider of robotic programming solutions that simplify and streamline traditionally complex industrial automation processes. Our innovative solution integrates cutting-edge features like 3D scanning, automated path optimization, and seamless robot code generation to make programming accessible and efficient for manufacturers handling high-mix, high-part complexity operations. Trusted by global leaders in industries such as media blasting, painting, and welding, Augmentus empowers companies to achieve scalability, reliability, and superior operational efficiency. Join us to revolutionize the future of robotics and automation. What You Will Do Design, develop, and maintain software components across backend services and system-level modules Apply sound software architecture and system design principles to real-world problems Implement efficient algorithms and data structures with attention to performance and reliability Collaborate with product, robotics, and platform teams to translate requirements into technical solutions Debug, test, and improve existing systems to ensure robustness and scalability Contribute to technical discussions, design reviews, and code reviews Requirements Bachelor’s or Master’s degree in Computer Science, Engineering or a related field Strong fundamentals in computer science, including algorithms, data structures, and system design Working knowledge of at least one of the following languages: C#, C++, or Java Exposure to backend development; full-stack experience is a plus Ability to reason about software architecture, modularity, and maintainability A portfolio demonstrating your work (e.g. GitHub, personal website, or relevant projects) Good to Have Experience with web frameworks, APIs, or distributed systems Familiarity with databases, cloud services, or containerized environments Prior exposure to robotics, automation, or industrial software systems	https://www.mycareersfuture.gov.sg/job/information-technology/software-developer-augmentus-b30dc999c9804de9b743cbfa7c2eb2fd?source=MCF&event=RecommendedJobJD	MCF-2026-0052939	Executive	0	Information Technology	4000	6500	40	2026-02-08
10	Software Engineer	ASMPT SINGAPORE PTE. LTD.	2 YISHUN AVENUE 7 768924	2026-01-09	\N	3	$4,000to$6,000Monthly	Job Description: We are seeking a Software Engineer to develop and optimize software solutions for advanced packaging semiconductor equipment. This role involves designing, implementing, and testing high-performance software to enhance automation, control, and data processing for semiconductor manufacturing. You will collaborate with cross-functional teams to drive innovation and improve system performance. Key Responsibilities: Design, develop, and maintain software for semiconductor equipment, including motion control, data acquisition, and process automation. Work closely with hardware and mechanical engineers to integrate software with precision mechanical and electronic components. Develop real-time and embedded systems software for high-speed, high-precision equipment. Perform software testing, debugging, and optimization to ensure reliability and performance. Implement machine learning, computer vision, and AI algorithms to improve semiconductor manufacturing processes (if applicable). Ensure software compliance with industry standards, cybersecurity protocols, and data integrity requirements. Participate in continuous improvement initiatives, focusing on software scalability, maintainability, and performance optimization. Maintain technical documentation and provide training/support to internal teams. Adhere to safety, quality, and regulatory standards in accordance with Singapore’s workplace regulations. Job Requirements: Min. Degree or higher in Computer Science, Software Engineering, Electrical Engineering, or a related field from a recognized institution. Experience in software development, preferably in the semiconductor or manufacturing industry. Proficiency in C++ for embedded systems, automation, or UI/UX development. Understanding of data analytics, AI/ML, or computer vision for semiconductor applications is a plus. Strong problem-solving skills and ability to work in a fast-paced environment. What we offer At ASMPT, we are committed to providing a supportive and rewarding work environment for our employees. Some of the key benefits you can expect include: Competitive salary and performance-based bonuses Company Transport Flexible work arrangements Comprehensive health and wellness benefits Opportunities for professional development and career advancement Collaborative and innovative company culture	https://www.mycareersfuture.gov.sg/job/engineering/software-engineer-asmpt-singapore-43804abc6ece2a774900b72fa483b117?source=MCF&event=RecommendedJobJD	MCF-2026-0051111	Fresh/entry level	2	Engineering, Manufacturing, Precision Engineering	4000	6000	39	2026-02-08
11	Software Engineer	ASMPT SINGAPORE PTE. LTD.	2 YISHUN AVENUE 7 768924	2026-01-09	\N	3	$4,000to$6,000Monthly	Job Description: We are seeking a Software Engineer to develop and optimize software solutions for advanced packaging semiconductor equipment. This role involves designing, implementing, and testing high-performance software to enhance automation, control, and data processing for semiconductor manufacturing. You will collaborate with cross-functional teams to drive innovation and improve system performance. Key Responsibilities: Design, develop, and maintain software for semiconductor equipment, including motion control, data acquisition, and process automation. Work closely with hardware and mechanical engineers to integrate software with precision mechanical and electronic components. Develop real-time and embedded systems software for high-speed, high-precision equipment. Perform software testing, debugging, and optimization to ensure reliability and performance. Implement machine learning, computer vision, and AI algorithms to improve semiconductor manufacturing processes (if applicable). Ensure software compliance with industry standards, cybersecurity protocols, and data integrity requirements. Participate in continuous improvement initiatives, focusing on software scalability, maintainability, and performance optimization. Maintain technical documentation and provide training/support to internal teams. Adhere to safety, quality, and regulatory standards in accordance with Singapore’s workplace regulations. Job Requirements: Min. Degree or higher in Computer Science, Software Engineering, Electrical Engineering, or a related field from a recognized institution. Experience in software development, preferably in the semiconductor or manufacturing industry. Proficiency in C++ for embedded systems, automation, or UI/UX development. Understanding of data analytics, AI/ML, or computer vision for semiconductor applications is a plus. Strong problem-solving skills and ability to work in a fast-paced environment. What we offer At ASMPT, we are committed to providing a supportive and rewarding work environment for our employees. Some of the key benefits you can expect include: Competitive salary and performance-based bonuses Company Transport Flexible work arrangements Comprehensive health and wellness benefits Opportunities for professional development and career advancement Collaborative and innovative company culture	https://www.mycareersfuture.gov.sg/job/engineering/software-engineer-asmpt-singapore-43804abc6ece2a774900b72fa483b117?source=MCF&event=RecommendedJobJD	MCF-2026-0051111	Fresh/entry level	2	Engineering, Manufacturing, Precision Engineering	4000	6000	39	2026-02-08
12	Software Engineer	PRESTO LABS PTE. LTD.	CAPITASKY, 79 ROBINSON ROAD 068897	2026-01-09	\N	3	$8,000to$15,000Monthly	Responsibilities Implement high-performance components for market data processing, order management, and strategy execution. Optimise latency, throughput, and reliability of all trading-critical services. Work closely with quantitative researchers and traders to productionize research models and algorithms. Define and enforce coding standards, architectural guidelines, and development best practices. Qualifications Minimum Qualifications Strong software engineering background with hands-on experience in real-time, low-latency systems. Proficiency in Linux systems programming, performance tuning, and concurrency/multithreading. Preferred Qualifications Advanced degree in Engineering, Mathematics, Computer Science, or a related field. Work conditions Highly competitive salary. Group Medical & Dental Insurance for all employees and their dependents. Meal Allowance during work hours.	https://www.mycareersfuture.gov.sg/job/engineering/software-engineer-presto-labs-7fad37db8620a10b0e4f7f91585848c7?source=MCF&event=RecommendedJobJD	MCF-2026-0052416	Executive	2	Engineering	8000	15000	79	2026-01-23
13	Software Engineer	PERSOL SINGAPORE PTE. LTD.	Islandwide	2026-01-18	\N	2	$5,000to$7,000Monthly	Job Summary We are seeking a skilled Software Engineer with strong experience in automation, production systems, and data-driven solutions. The ideal candidate will have hands-on expertise in scripting, cloud platforms, ETL workflows, and incident automation, with a proven ability to build scalable, secure, and reliable systems in enterprise environments. Key Responsibilities Design, develop, and maintain automation solutions using Python, Java, Shell scripting, and Ansible. Build and support production-grade systems, including monitoring, alerting, and incident automation. Develop and optimize ETL workflows, job schedulers (Cron, Autosys), and data pipelines. Integrate systems using REST APIs, Kafka, and messaging platforms. Perform log analysis, root cause analysis, and system performance tuning. Collaborate with cross-functional teams to deliver reliable, secure, and scalable solutions. Maintain documentation, SOPs, and contribute to continuous improvement initiatives. Participate in CI/CD pipelines and automation strategies for faster, safer deployments. Required Skills & Experience 5+ years of experience as a Software Engineer / Automation Engineer Strong programming skills in Python, Java, SQL, and Shell scripting. Hands-on experience with Ansible, GitHub, CI/CD, and job scheduling tools (Cron, Autosys). Solid understanding of Linux/Unix environments, system monitoring, and production support. Experience with ETL, data modeling, APIs, Kafka, and message queues. Familiarity with cloud platforms (IBM Cloud, Azure, or equivalent). Experience with monitoring and observability tools such as Splunk, Dynatrace, ServiceNow, Power BI. Good to Have Experience in AI/ML, NLP, or computer vision projects. Knowledge of VMware, Citrix, and virtualization platforms. ITIL certification or experience working in ITSM frameworks. Background in banking, healthcare, or enterprise IT environments. Interested candidates, who wish to apply for the above position, please send in your resume ajay.sharma@persolapac.com We regret to inform that only shortlisted candidates will be contacted PERSOL Singapore Pte Ltd EA License No. 01C4394 EA Reg No: R24123179 (Ajay Sharma) By sending us your personal data and curriculum vitae (CV), you are deemed to consent to PERSOL Singapore Pte Ltd and its affiliates to collect, use and disclose your personal data for the purposes set out in the Privacy Policy available at https://www.persolsingapore.com/policies. You acknowledge that you have read, understood, and agree with the Privacy Policy.	https://www.mycareersfuture.gov.sg/job/information-technology/software-engineer-persol-singapore-67650c1046d019653bad113fcda51d5c?source=MCF&event=Search	MCF-2026-0108906	Executive	5	Information Technology	5000	7000	0	2026-02-01
14	Software Engineer	AIRWALLEX (SINGAPORE) PTE. LTD.	CITY HOUSE, 36 ROBINSON ROAD 068877	2025-12-24	\N	3	$8,900to$16,000Monthly	About Airwallex Airwallex is the only unified payments and financial platform for global businesses. Powered by our unique combination of proprietary infrastructure and software, we empower over 200,000 businesses worldwide – including Brex, Rippling, Navan, Qantas, SHEIN and many more – with fully integrated solutions to manage everything from business accounts, payments, spend management and treasury, to embedded finance at a global scale. Proudly founded in Melbourne, we have a team of over 2,000 of the brightest and most innovative people in tech across 26 offices around the globe. Valued at US$8 billion and backed by world-leading investors including T. Rowe Price, Visa, Mastercard, Robinhood Ventures, Sequoia, Salesforce Ventures, DST Global, and Lone Pine Capital, Airwallex is leading the charge in building the global payments and financial platform of the future. If you’re ready to do the most ambitious work of your career, join us. What you’ll do We envision a future where our platform not only supports Airwallex internally but also serves as an easy-to-integrate product for our customers. By joining our team, you play a crucial role in realizing this vision, working alongside talented professionals to deliver business-critical features and solutions. Responsibilities: Lead the planning, design, and implementation of the Airwallex engineering system; Work with the business/product team to deeply understand the business needs, scenarios, and subsequent development directions, complete system analysis, architecture design, and core function development, and be able to grasp the design of complex systems to ensure the quality of complex architecture; Design and develop components based on the company's microservice framework; Introduce innovative technologies and innovative solutions for the team; Responsible for the construction and management of the technical team, and establish good internal coding standards. Who you are We're looking for people who meet the minimum qualifications for this role. The preferred qualifications are great to have, but are not mandatory. Minimum qualifications: More than 2 year of software development experience; Bachelor degree in computer science and related majors; Proficient in Java or other programming languages; Familiar with commonly used design patterns, with experience in design and development of large-scale distributed, high concurrency, high load, high availability systems; Master various common server technologies, which can optimize service response and data query, ensure various service quality, and solve the problems of high concurrency and high availability; Familiar with HTTP, TCP / IP protocol and REST specifications; Preferred qualifications: International clearing and settlement / foreign exchange transactions experiences; Experiences working with Cassandra / Redis / NoSQL / Hadoop; Experiences working with Kotlin / Scala / Python / Golang / R; Experiences working Docker Swarm / Kubernetes;	https://www.mycareersfuture.gov.sg/job/information-technology/software-engineer-airwallex-a1eb8c568ca3b076b25f083d6134d6aa?source=MCF&event=SuggestedJob	MCF-2025-1971356	Executive	2	Information Technology	8900	16000	96	2026-01-23
32	IT Analyst	ALS RECRUIT PTE. LTD.	REPUBLIC PLAZA, 9 RAFFLES PLACE 048619	2026-01-05	\N	3	$4,600to$5,000Monthly	An international law firm in Singapore is looking for a IT Analyst, responsible for providing expert technical support, maintaining critical firm infrastructure, and contributing to the deployment of new legal technologies and security protocols across our global network. Key Responsibilities: Act as the first and second-line point of contact for all IT-related issues (hardware, software, network, remote access, telecommunications) within the Singapore office, ensuring rapid resolution and minimal disruption to legal operations. Monitor, maintain, and troubleshoot local servers, networking equipment, desktop environments, and mobile devices, adhering to global IT standards. Provide support for core legal and business applications Assist in the implementation and enforcement of firm-wide IT security policies, including data protection, encryption, and adherence to legal regulatory requirements. Onboarding & Training: Configure new user devices, set up accounts, and conduct training for new hires on firm applications and IT best practices. Qualifications & Experience A minimum of 2 years of experience in an IT Support or Analyst role, preferably within a professional services environment (Law Firm, Finance, Consulting) Experience supporting legal-specific applications and familiarity with IT Service Management systems and best practices. Strong verbal and written communication skills in English, with the ability to explain complex technical issues to non-technical staff. A relevant diploma or degree in Information Technology, Computer Science, or a related field. To apply online please use the 'apply' function, alternatively you may send an email to j.ong@alsrecruit.com (EA: 16S8075/ R2090612)	https://www.mycareersfuture.gov.sg/job/information-technology/analyst-als-recruit-7c38ca67d83fe178e3a7711c54b880b4?source=MCF&event=SuggestedJob	MCF-2026-0018395	Executive	1	Information Technology	4600	5000	37	2026-02-04
15	Software developer	KRIS INFOTECH PTE. LTD.	Islandwide	2026-01-06	\N	3	$9,100to$15,000Monthly	Job Description: Research, design, and develop computer and network software or specialised utility programs. Analyse user needs and develop software solutions, applying principles and techniques of computer science, engineering, and mathematical analysis. Update software, enhance existing software capabilities, and develop and direct software testing and validation procedures. Work with computer hardware engineers to integrate hardware and software systems and develop specifications and performance requirements. Requirements: Candidates should have a minimum of seven years’ work experience as a Software Developer.	https://www.mycareersfuture.gov.sg/job/information-technology/software-developer-kris-infotech-28f3104ba4ebb4699ebb2010a7ae6bde?source=MCF&event=SuggestedJob	MCF-2026-0027413	Non-executive	7	Information Technology	9100	15000	55	2026-01-20
16	[GRIT] Software Testing Trainee (6 months)	RAZER (ASIA-PACIFIC) PTE. LTD.	RAZER SEA HQ, 1 ONE-NORTH CRESCENT 138538	2026-01-12	\N	3	$1,800to$2,400Monthly	The Software Testing Trainee will be responsible for creating and executing test cases, as well as supporting the development and debugging of software. The trainee should have a solid software engineering foundation and be eager to contribute to the quality and reliability of our AI gaming products. Responsibilities Analyze and monitor the performance of Razer’s AI gaming software Develop and execute manual test cases Build and maintain automation scripts Assist in maintaining the quality and stability of Razer’s products Work closely with product, UI/UX, and development teams Learning Objectives The Software Testing Trainee will learn to collaborate with a multidisciplinary team of data scientists, data engineers, and machine learning engineers working on AI-driven gaming software. The trainee will gain hands-on experience across testing, development, and CI/CD phases within a real engineering environment. Lastly, the trainee will be exposed to manual, automation, and performance testing, automation tools such as Robot Framework and Jenkins, software tools including Jira and Confluence and Microsoft Office tools (Word, Excel) Qualifications Diploma or Undergraduate studies in Information Technology, Computer Science, or related fields Excellent verbal and written communication skills Strong problem-solving abilities and high attention to detail Creative, passionate, and innovative mindset with the ability to work independently Proactive, motivated, and a strong team player Programming background (preferably Python) SQL experience is a plus Manual or automation testing experience is a plus Gaming or game development experience is a plus	https://www.mycareersfuture.gov.sg/job/information-technology/grit-software-testing-trainee-razer-ca5decee16b572fca8a8715e6a8ba842?source=MCF&event=Search	MCF-2025-1896387	Fresh/entry level	0	Information Technology	1800	2400	92	2026-02-11
17	*NEW* Operations Executive (Office Hours, 5 Days) #HJG	RECRUIT EXPRESS PTE LTD	NGEE ANN CITY, 391A ORCHARD ROAD 238873	2026-01-11	\N	7	$3,500to$7,000Monthly	Job Responsibilities Support the Operations team in project management and administrative tasks for clinical departments. Assist in planning, financial and budgetary assessment, and execution of assigned projects. Coordinate with clinical, nursing, facilities, and other operational stakeholders to ensure smooth project progress. Prepare timely status updates and reports for ongoing projects. Provide secretariat support for committees related to assigned projects. Job Requirements Bachelor’s Degree in any discipline Basic knowledge of Microsoft Office (Word, Excel, PowerPoint) Able to start work immediately If you are interested in this position, do kindly drop your most updated resume to joshua.gan@recruitexpress.com.sg and leonleong@recruitexpress.com.sg (Attn: Operations Executive) Leon Leong De Cong R1551708 Recruit Express Pte Ltd (Healthcare & Lifesciences Division) EA License: 99C4599	https://www.mycareersfuture.gov.sg/job/admin/new-operations-executive-hjg-recruit-express-b94a96dea2a4b9baa75f870ca6a1584e?source=MCF&event=SuggestedJob	MCF-2026-0062138	Fresh/entry level	1	Admin / Secretarial, General Management, General Work, Healthcare / Pharmaceutical, Medical / Therapy Services	3500	7000	38	2026-02-10
18	Operations /  Implementation Specialist	CENTRAL PROVIDENT FUND BOARD	TOWER B NOVENA SQUARE, 238B THOMSON ROAD 307685	2026-01-07	\N	2	$4,600to$7,200Monthly	At #TeamCPF, you’re not just joining a team; you are embracing a culture of excellence, collaboration, and meaningful impact. You will play a pivotal role in empowering over 4 million members to secure their retirement, healthcare, housing needs and better navigate life’s uncertainties. We thrive on sharp minds and insightful decisions. Your ability to analyse and think critically isn't just valued; it's essential. Every choice you make contributes to our collective success. Collaboration is our way of life. We believe in the power of effective partnerships and seamless communications across teams. Together, we amplify each other’s strengths and achieve remarkable results. Our learning never stops. We encourage your inquisitiveness and courage to embrace new challenges head-on. Your agility, readiness to challenge conventions, embrace of data-driven strategies, dedication to learning and applying new skills fuels our innovation and progress. At the core of everything we do lies a genuine desire to make a difference. We serve our community and support each other with compassion, empathy, and unwavering dedications. Every action we take is guided by a deep sense of purpose and a commitment to those we serve. Join us at #TeamCPF! Together, let's redefine possibilities and leave a legacy that echoes for generations. What you will be working on As an Operations/Implementation Specialist, you will play a pivotal role in driving operational efficiency, optimising processes, and enhancing the overall performance of our organisation. Your expertise in process review, automation, team management, operations-technology integration, and product management will be critical to the successful execution of our strategic initiatives. In this role, you will: 1. Process Review and Optimisation: a. Analyse existing operational processes to identify bottlenecks, inefficiencies, and areas for improvement. b. Collaborate with cross-functional teams to design and implement streamlined processes that enhance productivity and reduce operational costs. c. Continuously monitor and measure the effectiveness of implemented process improvements, making necessary adjustments as needed. 2. Automation and Technology Integration: a. Identify opportunities for automation and technology integration across various operational functions. b. Work closely with the IT and technology teams to develop and implement automated solutions that enhance efficiency and accuracy. c. Champion the adoption of new tools and technologies to streamline operations and improve decision-making. 3. Team Management and Leadership a. Lead and manage a team of operations professionals, providing mentorship, guidance, and performance feedback. b. Foster a collaborative and positive team environment that encourages innovation and continuous learning. c. Delegate tasks and responsibilities effectively to ensure optimal team performance and project outcomes. 4. Product Management a. Collaborate with the product development team to understand product features, functionalities, and user requirements. b. Contribute insights from an operations perspective to influence product design and development, ensuring seamless implementation and user satisfaction. c. Assist in defining product roadmaps, release schedules, and feature prioritisation based on operational considerations. What we are looking for We value the diverse talents and experiences that each individual brings to the table. While mastery of every requirement may not be necessary, familiarity and expertise in some of the following areas will position you for success within this team. Demonstrate leadership abilities either through academic, extracurricular, or work experiences. Demonstrate willingness to learn, embrace change, adapt, and thrive in a dynamic environment. Ability to generate creative solutions proactively, think beyond conventional boundaries, and actively drive positive change. Ability to contribute to a positive work culture, foster collaboration and build trust among team members. The seniority of appointment and actual corporate job title will commensurate with individual work experiences. We welcome fresh graduates in any discipline and candidates without working experience to apply. To help us better understand your academic background, please provide an official or unofficial copy of your academic transcript, as well as any other relevant documents or certificates that you believe would support your application. Position is on 2-year full time contract directly under the payroll of CPF Board with potential for emplacement into permanent position. What you can expect Being part of #TeamCPF means embarking on a challenging and rewarding career in a progressive workplace that values productivity and growth. Here’s what awaits you: Opportunities to engage in a mix of formal and informal training, keeping your skills sharp in our ever-evolving technological landscape. Promotion opportunities based on your capability and on-the-job performance. A vibrant community of like-minded and friendly colleagues, where collaboration and creativity thrive. A hybrid work model that offers flexibility for remote work, subject to exigencies of service. Flexible dress code that empowers you to choose your appropriate outfit for the day. A comprehensive rewards package that includes annual leave, pro-family leave, medical and dental benefits, and access to recreational activities.	https://www.mycareersfuture.gov.sg/job/admin/operations-implementation-specialist-central-provident-fund-board-6c75b66ebd13e795627b0ff03ef34364?source=MCF&event=SuggestedJob	MCF-2025-1769239	Professional	0	Admin / Secretarial, Consulting, Customer Service, General Management, Information Technology	4600	7200	347	2026-02-06
19	Senior Software Engineer, GenAI Platforms	SINGAPORE EXCHANGE LIMITED	SGX CENTRE I, 2 SHENTON WAY 068804	2026-01-08	\N	5	$15,000to$23,000Monthly	Role Summary: We are looking for an experienced Software Engineer to manage the design, development, delivery and maintenance of business applications and systems. The individual will manage and mentor junior engineers to ensure project deliveries meet the desired quality and standards. Role Responsibilities: Overseeing project strategies and processes Coordinate tasks among team members Developing guidelines for software testing Designing product upgrades and improvements Analyzing data and tracking metrics Maintaining technical documentation Role Requirements: Bachelor’s degree in a relevant field such as Computer Science or Information Technology Research and testing capabilities Data analysis Tracking and reporting project progress Familiarity with job tools and software Collaborating within a team Communicating between team members and engineering leadership Analytical thinking Strong attention to details	https://www.mycareersfuture.gov.sg/job/banking-finance/senior-software-engineer-genai-platforms-singapore-exchange-e544538abbccdc3ae9bbb6c934b8e72e?source=MCF&event=SuggestedJob	MCF-2026-0045280	Professional	5	Banking and Finance, Information Technology	15000	23000	74	2026-01-29
20	Senior Manager, HR Technology Services	COACH OPERATIONS SINGAPORE PTE. LTD.	ROBINSON 77, 77 ROBINSON ROAD 068896	2026-01-12	\N	5	$9,000to$13,000Monthly	Make a Lasting Impression. Join Tapestry, the first New York-based house of modern luxury lifestyle brands. A successful career at Tapestry is built on hard work, determination and a genuine passion for what you do. At Tapestry, you are part of a global house of brands that is built around our shared values of optimism, innovation and inclusivity. We believe anyone from anywhere can have the best idea, and with creativity and perseverance, anything is possible. Whether it be Coach or Kate Spade, each of our great brands around the world helps people express themselves in their own unique ways. The Senior Manager, HR Technology (APAC) represents the global HR Technology & Solutions (HRTS) team across the Asia Pacific region. This role ensures that global HR technology strategies, platforms, and governance models are effectively executed and supported locally, while capturing regional nuances, compliance needs, and business priorities to inform global decision-making. The role spans multiple markets across Asia Pacific, including Mainland China, Hong Kong, Taiwan, Japan, Korea, and Australia/New Zealand. The position has a strong emphasis on Workforce Management (Time & Attendance and Scheduling), with additional responsibilities supporting the global Workday HCM platform and in-region HR technology solutions, including Recruiting and Benefits systems. The ideal candidate is hands-on, collaborative and combines technical depth and operational excellence with a global mindset. Key Responsibilities Serve as the strategic bridge between global HR Technology leadership in New York and regional HR, IT, and Operations teams. Represent the global HR Technology & Solutions organization in APAC to drive alignment, transparency, and shared ownership of the HR tech roadmap and outcomes. Partner with global HRTS colleagues to support the global Workday HCM platform, contributing to governance forums, roadmap discussions, enhancement prioritization, and release testing. Oversee and support Workforce Management systems across APAC (Time & Attendance, Scheduling), ensuring effective operations, compliance, and alignment with global standards. Manage and support region-specific HR technology platforms, including Recruiting, Benefits and Payroll systems, ensuring integration and data consistency with the global ecosystem. Oversee the planning and delivery of HR technology projects, ensuring alignment with business objectives, effective resource management, and strong coordination across global and regional teams from requirements through deployment. Capture and communicate regional needs, market nuances, and regulatory requirements to inform global system design and strategy. Collaborate with HR and IT partners to implement technology enhancements, troubleshoot issues and drive process improvements. Coordinate and support testing, release management, and change enablement activities for systems impacting the APAC region. Partner with vendors and managed service providers to ensure consistent, high-quality service delivery. Contribute to global governance and compliance activities, ensuring adherence to platform standards, architecture, and SOX controls. Promote continuous improvement and value creation through analytics, process optimization, and adoption of emerging technologies, including the adoption and integration of AI and ML technologies. Lead and foster a collaborative, high-performing team environment, managing direct reports and vendor resources to ensure alignment, accountability, and consistent service delivery across regions. Qualifications 8–10 years of broad experience across various HR technologies, with proven expertise in Workforce Management (Time & Attendance and Scheduling) and Recruiting processes and tools. Deep understanding of HR operations, compliance, and data privacy requirements across key APAC markets. Ability to operate within a global, matrixed organization, balancing regional context with global direction. Demonstrated ability to lead, develop, and motivate direct reports, fostering professional growth and high performance within a regional or global team structure. Experience managing vendor and/or managed service provider relationships. Strong analytical, communication, and stakeholder management skills. Able to travel regularly within APAC markets and occasionally to New York headquarters. Preferred Skills Experience with Workday HCM, UKG Pro WFM / Kronos, Workforce Software Workforce Management Understanding of integration management, data governance, and security frameworks. Project management experience, including familiarity with Agile or iterative delivery methodologies. Strong cross-cultural communication and collaboration skills, including fluency in both Mandarin and English to support effective regional communication and partnership. Passion for technology innovation, operational excellence, and continuous improvement.	https://www.mycareersfuture.gov.sg/job/human-resources/senior-manager-hr-technology-services-coach-operations-singapore-fc9aff5d291bbc331049d49a5165b5a0?source=MCF&event=SuggestedJob	MCF-2026-0070366	Middle Management	10	Human Resources, Information Technology	9000	13000	55	2026-02-11
21	Software Tester (AMK)	MAESTRO HUMAN RESOURCE PTE. LTD.	Islandwide	2026-01-08	\N	6	$4,000to$5,500Monthly	At least 2 years of experience performing software testing. Independent and able to interact with software engineer to draft out the acceptance test procedures. Able to translate acceptance test procedures into User manual. Minimum Diploma or Degree in Engineering field. 5 day week @ AMK area Maestro HR damien lee tian hong R1106726 16C8462	https://www.mycareersfuture.gov.sg/job/information-technology/software-tester-maestro-human-resource-c0e1cd604618e5f3368cc9c6dc5ac6b1?source=MCF&event=SuggestedJob	MCF-2026-0044658	Executive	2	Information Technology	4000	5500	58	2026-02-07
33	SAP Project Manager	TRINITY CONSULTING SERVICES PTE. LTD.	Islandwide	2026-01-05	\N	3	$9,000to$13,000Monthly	· Minimum 10+ years of experience in SAP · Must have worked in local or foreign banks · Must have implemented full end to end projects for SAP ERP, Financial Consolidation and Reporting, Enterprise Budgeting and Forecasting · Must understand financial data · Able to perform deep dive impact assessment, detailed data analysis and data profiling · Able to facilitate and drive workshop discussions with business and tech teams · Strong communication skills, i.e., preparing high-quality & concise presentation slides to senior management · Strong stakeholders engagement skills	https://www.mycareersfuture.gov.sg/job/information-technology/sap-project-manager-trinity-consulting-services-623876673b58f97f4502b2202abc77c3?source=MCF&event=SuggestedJob	MCF-2026-0019619	Professional	10	Information Technology	9000	13000	34	2026-02-04
22	Software Developers (Many positions /  Permanent)	TALENTSIS PTE. LTD.	Islandwide	2026-01-02	\N	6	$4,900to$6,800Monthly	💻 Software Engineer (Fullstack) Location: Singapore Employment Type: Full-Time 🛠️ Job Description Develop and enhance fullstack applications with support from senior engineers Build and integrate secure RESTful APIs Write clean, maintainable code with secure coding practices Support DevSecOps tasks like code scanning and automated testing Deploy and maintain apps on cloud platforms (AWS or Azure) Participate in Agile ceremonies (stand-ups, sprint planning, retros) Work on systems that integrate with Singpass, Corppass, and other govtech platforms ✅ Requirements 0–3 years of fullstack development experience Proficient in at least one backend language and one frontend framework Familiar with RESTful API development and integration Basic knowledge of cloud platforms and secure coding Exposure to Agile and DevSecOps practices is a plus Passionate about learning and contributing to public sector projects Your recruiter for this job: 📱 WhatsApp Chally @ 6304 8675 for a quicker response 🔗 Connect with me on LinkedIn 📧 Chally | chally@talentsis.com.sg Talentsis Pte Ltd | EA No: 20C0312	https://www.mycareersfuture.gov.sg/job/information-technology/software-developers-talentsis-36575c0e04d4fc7d954ebaa398ccffa0?source=MCF&event=SuggestedJob	MCF-2026-0003156	Fresh/entry level	1	Information Technology	4900	6800	56	2026-02-01
23	Software Engineer - Sr. Consultant level	VISA WORLDWIDE PTE. LIMITED	SINGAPORE POST CENTRE, 10 EUNOS ROAD 8 408600	2026-01-06	\N	6	$11,000to$17,000Monthly	Company Description Visa is a world leader in payments and technology, with over 259 billion payments transactions flowing safely between consumers, merchants, financial institutions, and government entities in more than 200 countries and territories each year. Our mission is to connect the world through the most innovative, convenient, reliable, and secure payments network, enabling individuals, businesses, and economies to thrive while driven by a common purpose – to uplift everyone, everywhere by being the best way to pay and be paid. Make an impact with a purpose-driven industry leader. Join us today and experience Life at Visa. Job Description Visa’s Technology Organization is a community of problem solvers and innovators reshaping the future of commerce. We operate the world’s most sophisticated processing networks capable of handling more than 65k secure transactions a second across 80M merchants, 15k Financial Institutions, and billions of everyday people. While working with us you’ll get to work on complex distributed systems and solve massive scale problems centered on new payment flows, business and data solutions, cyber security, and B2C platforms. The Opportunity: We are looking for Versatile, curious, and energetic Software Engineers who embrace solving complex challenges on a global scale. As a Visa Software Engineer, you will be an integral part of a multi-functional development team inventing, designing, building, and testing software products that reach a truly global customer base. While building components of powerful payment technology, you will get to see your efforts shaping the digital future of monetary transactions. The Work itself: Design code and systems that touch 40% of the world population while influencing Visa’s internal standards for scalability, security, and reusability Collaborate multi-functionally to create design artifacts and develop best-in-class software solutions for multiple Visa technical offerings Actively contribute to product quality improvements, valuable service technology, and new business flows in diverse agile squads Develop robust and scalable products intended for a myriad of customers including end-user merchants, b2b, and business to government solutions. Leverage innovative technologies to build the next generation of Payment Services, Transaction Platforms, Real-Time Payments, and Buy Now Pay Later Technology Opportunities to make a difference on a global or local scale through mentorship and continued learning opportunities Essential Functions: Works directly with product owners to gather and refine requirements across products, adding and taking into account existing tools and solutions across the organization. Develops and designs advanced architect solutions that are robust and scalable, considering integrations with other solutions across the internal technical ecosystem. Provides domain expertise on the development of technical documentation of solutions and contributes to standard processes in technical documentation as needed. Plays a key role in the development and delivery of new features across products from end-to-end. The Skills You Bring: Energy and Experience: A growth mindset that is curious and passionate about technologies and enjoys challenging projects on a global scale Challenge the Status Quo: Comfort in pushing the boundaries, ‘hacking’ beyond traditional solutions Language Expertise: Expertise in one or more general development languages (e.g., Java, C#, C++) Builder: Experience building and deploying modern services and web applications with quality and scalability Learner: Constant drive to learn new technologies such as Angular, React, Kubernetes, Docker, etc. Partnership: Experience collaborating with Product, Test, Dev-ops, and Agile/Scrum teams. We do not expect that any single candidate would fulfill all of these characteristics. For instance, we have exciting team members who are really focused on building scalable systems but didn’t work with payments technology or web applications before joining Visa. This is a hybrid position. Expectation of days in the office will be confirmed by your Hiring Manager. Qualifications Basic Qualifications 8+ years of relevant work experience with a Bachelor’s Degree or at least 5 years of experience with an Advanced Degree (e.g. Masters, MBA, JD, MD) or 2 years of work experience with a PhD, OR 11+ years of relevant work experience. Preferred Qualifications 9 or more years of relevant work experience with a Bachelor's degree or 7 or more relevant years of experience with an Advanced Degree (e.g. Masters, MBA, JD, MD) or 3 or more years of experience with a PhD Proven experience designing and developing backend applications for high-performance, distributed systems. Solid understanding of blockchain technologies, DeFi protocols, consensus protocols and security schemes. Strong proficiency in developing smart contracts for EVM-compatible blockchains, strong knowledge of ERC standards and EIPs for building scalable dApps. Proven expertise developing software within the Secure Software Development Life Cycle (SSDLC) model. Strong proficiency in object-oriented programming languages (Java) and scripting languages (Javascript, typescript) Solid understanding of data structures and optimizing storage for on-chain data Proven experience scaling dApps for high throughput, low cost and consistency Experience with test-driven development (TDD), unit testing, and performance testing. Experience with CI/CD tools. Highly motivated and quick to learn new technologies to tackle complex challenges. Background in payments and financial services is a plus. Strong interpersonal, facilitation, and leadership abilities, with effective written and verbal communication skills. Demonstrated ability to present complex concepts clearly and succinctly. Additional Information Visa is an EEO Employer. Qualified applicants will receive consideration for employment without regard to race, color, religion, sex, national origin, sexual orientation, gender identity, disability or protected veteran status. Visa will also consider for employment qualified applicants with criminal histories in a manner consistent with EEOC guidelines and applicable local law.	https://www.mycareersfuture.gov.sg/job/information-technology/software-engineer-sr-consultant-level-visa-worldwide-d49f3135a772eb35d762fdcaf4d40fe1?source=MCF&event=SuggestedJob	MCF-2026-0025571	Professional	8	Information Technology	11000	17000	50	2026-01-20
24	IT System Engineer (Permanent)	TALENTSIS PTE. LTD.	Islandwide	2026-01-05	\N	6	$4,500to$6,000Monthly	Responsibilities: ·Plan, execute, monitor and assist in the installation and ongoing support and maintenance of all hardware, software and networks in project delivery ·Conduct root cause analysis & implement pro-active measures ·Responsible for supporting operational systems satisfying contractual Service Level Agreement ·Perform and manage routine preventive maintenance and operational activities promptly and effectively ·Perform troubleshooting and fault rectification ·Provide up-to-date project documentation and reports ·Diagnose and rectify technical issues ·Perform standby duties if required Requirements: ·Experience in Windows server OS, Unix/Linux OS & virtualization environment (VMware, HyperV etc.) ·Strong troubleshooting skills and analytical mind with problem-solving aptitude · Excellent written and verbal communication to convey technical ideas to both technical and non-technical audiences and contribute within a team environment ·Pro-active, dynamic and with good analytical/conceptual thinking ·Able to work independently as well as in a team and good interpersonal skills ·Good Working knowledge with VPN, firewall appliances would be an advantage ·Good working knowledge with routers, switches would be an advantage ·Good working knowledge in hardware like servers, storage area networks (SAN), network-attached storage (NAS) devices •Experience in hardening of OS, system and network equipment •Experience in Patch Management •Good Knowledge of IT Infra services like Active Directory, DHCP, DNS, Exchange/Mail Service, Database, Web or App Server etc. ·Entry level candidates are welcome. Candidates with more/ complexity of experience will be considered for a senior role. Only shortlisted candidates will be notified. Please email a copy of your detailed resume to bianca@talentsis.com.sg for immediate processing. (EA Reg No: 20C0312)	https://www.mycareersfuture.gov.sg/job/information-technology/system-engineer-talentsis-fa5ed8b880c3fa7874ed6073de278aa7?source=MCF&event=SuggestedJob	MCF-2026-0014369	Middle Management	2	Information Technology	4500	6000	39	2026-02-04
25	Business Process Analyst /  Project Manager	WIPRO LIMITED (Singapore Branch)	Islandwide	2026-01-12	\N	6	$9,000to$12,000Monthly	Wipro Limited is a leading global information technology, consulting and business process services company. We harness the power of cognitive computing, hyper-automation, robotics, cloud, analytics and emerging technologies to help our clients adapt to the digital world and make them successful. A company recognized globally for its comprehensive portfolio of services, strong commitment to sustainability and good corporate citizenship, we have over 220,000 dedicated employees serving clients across six continents. Together, we discover ideas and connect the dots to build a better and a bold new future. Business Process Analyst/ Project Manager As a Business Process Analyst/Project Manager, you are responsible for interfacing with clients for functional requirements management and business process analysis and improvement. You will also manage mid-size projects/initiatives or co-ordinate with program managers to support large complex programs. Roles & Responsibilities: Requirements management and analysis. Business process analysis, documentation and mapping. Process improvement and solution building. Excellent verbal and written communication. Must be able to prepare presentations to share findings and ideas with senior client stakeholders. Interaction with external suppliers and help define a process improvement and product feature roadmap. Cross functional stakeholder co-ordination. Project management & co-ordination. Requirements: A bachelor’s degree in business or related field or an MBA. A minimum of 5 years experience in business analysis or a related field and total of 8-10 years of PM. Exceptional analytical and conceptual thinking skills with a mind set for continuous process improvement. The ability to influence stakeholders and work closely with them to determine acceptable solutions. Working in Agile environments is a plus. Agile/Scrum Certification is preferred. Business Analysis/Project Management/Six Sigma Certification is a plus. Knowledge of Supply Chain Management , Logistics experience is a must have. Experience with consumer electronics prototypes is nice to have. Experience with Oracle Supply Chain systems for SCM/Logistics is desirable. We thank all applicants for your interest but regret to inform that only shortlisted candidates would be notified. We are an Equal Opportunity Employer. All qualified applicants will receive consideration for employment without regard to race, color, caste, creed, religion, gender, marital status, age, ethnic and national origin, gender identity, gender expression, sexual orientation, political orientation, disability status, protected veteran status, or any other characteristic protected by law.	https://www.mycareersfuture.gov.sg/job/information-technology/business-process-analyst-project-manager-wipro-566adc8456aafedca9b8f55017895447?source=MCF&event=SuggestedJob	MCF-2026-0068219	Professional	8	Information Technology	9000	12000	36	2026-02-11
26	Manual Tester	MANPOWER STAFFING SERVICES (SINGAPORE) PTE LTD	GUOCO TOWER, 1 WALLICH STREET 078881	2026-01-09	\N	1	$4,000to$5,500Monthly	Key Responsibilities: Prepare test cases/test artefacts taking guidance from the functional specifications or user story Prepare Requirement Tracability Matrix Prepare test data using tools such as SQL scripts Execute both manual and automaed test scripts Analyse test results to predict user behaviour, identify bugs and suggest solutions to minimise problems Document and produce daily test report Coordinate and liaise with Business Analysts and Developers Assist business users in performing User Acceptance Test Execute automation test cases Qualifications: Bachelor’s degree in Computer Science, Information Technology, or a related field. 1 years of experience in software testing Experience with test management tools (e.g., JIRA, TestRail, etc) and automation tools (e.g., Tosca, Selenium, etc). Excellent analytical, problem-solving, and decision-making skills. Strong communication skills, both written and verbal.	https://www.mycareersfuture.gov.sg/job/information-technology/manual-tester-manpower-staffing-services-3a37d780c46745170b35241a4af766fc?source=MCF&event=SuggestedJob	MCF-2026-0054207	Executive	1	Information Technology	4000	5500	71	2026-02-08
27	Business Analyst	VIRTUSA SINGAPORE PRIVATE LIMITED	ESR BIZPARK @ CHANGI, 8 CHANGI BUSINESS PARK AVENUE 1 486018	2026-01-14	\N	3	$6,000to$12,000Monthly	BUSINESS ANALYST RESPONSIBILITY • Drive product outcomes by delivering actionable insights. • Conduct market analyses to identify problem space and opportunity size. • Evaluate existing solutions to identify unique opportunities or areas of synergies. • Conduct user interviews and gather insights to inform formulation of problem statement. • Define key success factors, identify relevant metrics, and build dashboards to track metrics. • Analyse results post- release to identify areas of improvement. • Analyse impact of requested changes, assess reasonableness of resource requirements. EXPERIENCE AND SKILLS NEEDED • Proven record of collecting and synthesizing data to derive actionable insights. • Excellent written and verbal communication skills to pitch ideas and influence stakeholders. • End to end experience working with product team to build products. • Ability to work effectively and independently under pressure and prioritize effectively to meet tight deadlines. • Computer science, product management related degrees or diplomas are a plus	https://www.mycareersfuture.gov.sg/job/information-technology/business-analyst-virtusa-singapore-7f8607c8d48a4a0b09d74f28120c5056?source=MCF&event=SuggestedJob	MCF-2026-0089080	Professional	4	Information Technology	6000	12000	76	2026-01-28
28	Software Engineer, Internship	PALANTIR TECHNOLOGIES SINGAPORE PTE. LTD.	ASIA SQUARE TOWER 2, 12 MARINA VIEW 018961	2026-01-14	\N	4	$8,500to$8,500Monthly	A World-Changing Company Palantir builds the world’s leading software for data-driven decisions and operations. By bringing the right data to the people who need it, our platforms empower our partners to develop lifesaving drugs, forecast supply chain disruptions, locate missing children, and more. The Role Software Engineers at Palantir build software at scale to transform how organisations around the world use data. As a Software Engineer Intern, you’ll have an opportunity to grow more quickly than you ever envisioned, as you contribute high-quality code directly to Palantir Gotham, Palantir Foundry, or Palantir Apollo: products that are deployed at some of the most important institutions across the public and private sectors. You'll create features used by research scientists, aerospace engineers, intelligence analysts, and economic forecasters, in countries around the world. Palantir's Product Development organisation is made up of small teams of Software Engineers, each focusing on a specific aspect of a product. For example, you might join a team that builds a Foundry front-end application, or a component of the Gotham release infrastructure. We encourage communication and collaboration among teams to share context, skills, and experience, so you'll learn about many different aspects of each product. Core Responsibilities As a Software Engineer, you are involved throughout the product lifecycle - from idea generation, design, and prototyping to execution and shipping while also being paired with a mentor dedicated to your growth and success. You'll collaborate closely with technical and non-technical counterparts to understand our customers' problems and build products that tackle them. One of the most effective ways to understand what our users need is to meet them. You may receive an opportunity to tour the assembly line at an auto-manufacturer or join a counter-terror analyst at their desk to really understand their mission and difficulties. SWE principles include: • Ownership: We see projects through from beginning to end in spite of obstacles we may encounter. • Collaboration: We work internally with people from a variety of backgrounds — such as other Software Engineers, Product Managers, Designers and Product Reliability Engineers. We also partner with our business development teams (Forward Deployed Engineers, Deployment Strategists) in order to understand and solve our customers' problems. • Trust: We trust each other to effectively handle time and priorities, and don't micromanage. We want people to have the space to think for themselves, while feeling supported by their team. Technologies We Use It doesn’t matter what languages you know when you join us, but it does matter that you can write clean, effective code and learn new languages quickly. Our software is constantly evolving, so we need engineers who can do the same. Alongside peers that bring diverse experience - whether you’re a former university TA, switched to CS recently, or are a hackathon enthusiast — you'll build your skills to apply the best technology to solve a given problem. Right now, we use: • Varying languages, including Java and Go for backend and Typescript for frontend • Open-source technologies like Cassandra, Spark, Elasticsearch, React, and Redux • Industry-standard build tooling, including Gradle, Webpack, and GitHub What We Value Ability to communicate and collaborate with a variety of individuals, including engineers, users and non-technical team members. Willingness to learn and make decisions independently, and the ability to ask questions when needed. What We Require Engineering background in fields such as Computer Science, Mathematics, Software Engineering, and Physics. Familiarity with data structures, storage systems, cloud infrastructure, front-end frameworks, and other technical tools. Experience coding in programming languages, such as Java, C++, Python, JavaScript, or similar languages. Must be planning on graduating in 2027. This should be your final internship before graduating. To apply, please submit the following: An updated resume / CV - please do so in PDF format. Thoughtful responses to our application questions. Palantir is particularly interested in applicants who have a current right to work in Singapore, and we encourage Singapore citizens to apply. Salary The estimated salary range for this position is estimated to be $8,500 SGD/month. Further note that total compensation for this position will be determined by each individual’s relevant qualifications, work experience, skills, and other factors. This estimate excludes the value of any benefits offered; and the potential future value of any long-term incentives. Life at Palantir We want every Palantirian to achieve their best outcomes, that’s why we celebrate individuals’ strengths, skills, and interests, from your first interview to your longterm growth, rather than rely on traditional career ladders. Paying attention to the needs of our community enables us to optimize our opportunities to grow and helps ensure many pathways to success at Palantir. Promoting health and well-being across all areas of Palantirians’ lives is just one of the ways we’re investing in our community. Learn more at Life at Palantir and note that our offerings may vary by region. In keeping consistent with Palantir’s values and culture, we believe employees are “better together” and in-person work affords the opportunity for more creative outcomes. Therefore, we encourage employees to work from our offices to foster connectivity and innovation. Many teams do offer hybrid options (WFH a day or two a week), allowing our employees to strike the right trade-off for their personal productivity. Based on business need, there are a few roles that allow for “Remote” work on an exceptional basis. If you are applying for one of these roles, you must work from the city and or country in which you are employed. If the posting is specified as Onsite, you are required to work from an office. If you want to empower the world's most important institutions, you belong here. Palantir values excellence regardless of background. We are committed to making the application and hiring process accessible to everyone and will provide a reasonable accommodation for those living with a disability. If you need an accommodation for the application or hiring process, please reach out and let us know how we can help.	https://www.mycareersfuture.gov.sg/job/engineering/software-engineer-internship-palantir-technologies-singapore-24ce1dc9f0e54975eab2563146ba0a57?source=MCF&event=SuggestedJob	MCF-2026-0089614	Fresh/entry level	1	Engineering	8500	8500	69	2026-01-28
29	Desktop Engineer at Ang Mo Kio (Shuttle Service provided), Up to $4,500 + PB + Annual Increment (Office hours)	SUCCESS HUMAN RESOURCE CENTRE PTE. LTD.	Islandwide	2026-01-09	\N	2	$4,000to$4,500Monthly	- 2 years contract (with chance of extension or conversion to perm) - Up to $4,500 + PB + Annual Increment - Mon – Fri: 8am - 5.30pm - Ang Mo Kio (Shuttle Service provided from Yio Chu Kang MRT) Job Responsibilities: We are seeking a proactive and service-oriented Desktop Engineer to join our IT support team. The ideal candidate will provide on-site helpdesk support, troubleshoot technical issues, and coordinate with vendors, contractors, and clients to ensure smooth IT operations. This role requires a strong foundation in IT support, basic networking knowledge, and a willingness to learn and work independently. ​Provide on-site helpdesk support for end-users, including troubleshooting network, hardware, software, and peripheral issues. Liaise with vendors, contractors, and clients to resolve IT-related issues and support project implementation. Install, configure, and maintain desktop and laptop systems, printers, and other IT equipment. Maintain accurate documentation of issues, resolutions, and system changes/upgrade Assist in IT projects such as system upgrades, office relocations, and new deployments. Ensure compliance with IT policies and procedures. Conduct Standard Client system setup, patching, configuration and troubleshooting Perform Active Directory domain and GPO system administration Perform IT Assets management, IT procurement administration, and maintenance contract management. Conduct end user training / briefing Period: 2 years contract (with chance of extension or conversion to perm based on performance and headcount needs) Location: Ang Mo Kio (Shuttle Service provided from Yio Chu Kang MRT) Working hours: Mon – Fri: 8am - 5.30pm Salary: Up to $4,500 + PB + Annual Increment Job Requirements: Minimum Diploma in relevant discipline Minimum 1–2 years of relevant experience in desktop support or IT helpdesk roles. Basic networking knowledge (e.g., IP addressing, DNS, DHCP, LAN/WAN troubleshooting). Interested applicants, kindly email your detailed resume (MS Word format is preferred): faiza@successhrc.com.sg (Reg No: R24124163) Please ensure that applications sent through email are no bigger than 1Mb. We thank all applicants for your interest but regret to inform that only shortlisted candidates would be notified. Success Human Resource Centre Pte Ltd (EA License Number: 97C4832) 160 Robinson Road, #13-07/08/09 SBF Center, Singapore 068914 T: 6337 3183 | W: www.successhrc.com.sg	https://www.mycareersfuture.gov.sg/job/information-technology/desktop-engineer-ang-mo-kio-4500-pb-annual-increment-success-human-resource-centre-12a41a7dc25927664a7d73e5354beaa4?source=MCF&event=SuggestedJob	MCF-2026-0056920	Executive	1	Information Technology	4000	4500	60	2026-02-08
34	Project Coordinator  /  PMO	HELIUS TECHNOLOGIES PTE. LTD.	Islandwide	2026-01-07	\N	1	$5,500to$7,000Monthly	Job Responsibilities Role :Project Coordinator / PMO The candidate will be a member of the PMO Office in Singapore. The role is to provide support on IT financials, personnel on-off boarding, contract management, invoice processing and other administrative function for the IT department. IT Financials Handle invoice processing; verification of timesheets and invoices Oversee month-end time booking process and work with various IT functions to ensure timely, accurate and complete time bookings. Support other key financial activities and reporting (e.g. accruals, cost allocation) and handle ad-hoc queries. Support Project Leads on resource forecasting activities Personnel On/Off-boarding Work with various IT Managers, vendors and HR to ensure that resources are On/Off-boarded timely and in line with standards and policies. Contract Management Responsible for maintenance of the global contract database Support the contract maintenance renewal process and other contract administration activities. Assist and provide support on periodic management reports. Support other departmental administration, IT events and other initiatives. Project Management Support Skills Requirements of the Role Professional and Technical Basic knowledge of Singapore financial accounting standards Proficient in Excel Knowledge of Access and VBA macro an advantage Good communication skill Organised, systematic and meticulous ************************************************************************************ Interested candidate please share your updated copy of resume at ashwani@helius-tech.com ********************************************************************************** Ashwani - Licence No: R1114530 Helius Technologies Pte Ltd - (Licence No: 11C3373)	https://www.mycareersfuture.gov.sg/job/information-technology/project-coordinator-pmo-helius-technologies-0d2d1b0894d373b23ac642eb5e738a8e?source=MCF&event=SuggestedJob	MCF-2026-0036289	Professional	6	Information Technology	5500	7000	33	2026-01-21
35	Software Test Engineer	HYUNDAI MOTOR GROUP INNOVATION CENTER IN SINGAPORE PTE. LTD.	2 BULIM LINK 649674	2026-01-08	\N	6	$4,000to$8,000Monthly	Your Mission This position will be responsible for driving strategic direction and operational excellence for our Software Defined Factory (SDF). This is a great opportunity to apply your talent in software QA, testing the CI/CD pipeline and DevOps . The ideal candidate will have strong programming skills in with expertise with modern testing frameworks like Selenium, Playwright, & deep experience with CI/CD pipeline integration. What To Expect [Technical DevOps] Establish and enforce robust testing frameworks, combining manual and automated testing to ensure product quality, compliance, and reliability. Design and develop automated test scripts that validate functionality without manual intervention Build and maintain automated test suites using modern frameworks (Selenium, Playwright etc) Execute comprehensive QA tests across databases, networks, applications, systems, & software Perform regular automated testing cycles and regression tests as part of CI/CD pipeline processes Create test data setup and cleanup scripts for testing environments Champion risk-based testing methodologies to proactively identify vulnerabilities, mitigate risks, and prevent defects early in the development cycle. Work closely with development, DevOps, and operations teams to integrate testing seamlessly into CI/CD pipelines and across the software development lifecycle (SDLC). [Process Improvement & Analysis] Locate bugs and quality issues across business, development, and service-level IT processes Review test results and document any defects found during testing Present quality metrics and testing reports to stakeholder teams [Technical Implementation] Drive innovation in QA by implementing AI-driven test automation, predictive analytics, and modern verification strategies to boost testing efficiency and accuracy. Define and configure automation tools and frameworks to enhance testing capabilities, maintain and optimize existing tools Develop performance and load tests to validate system scalability [Documentation & Standards] Create comprehensive test plans and automation guidelines Establish testing best practices across development teams Update test documentation to reflect current processes and procedures Ensure compliance and security testing requirements are met through automation [General] Work and collaborate with development teams, DevOps team members during agile sprint planning to manage and identify testing QA requirements. Participate in agile ceremonies including stand-ups, retrospectives, and sprint planning Coordinate with product owners/end users to validate requirements and acceptance criteria Partner with infrastructure teams to optimize test environment management Mentor development teams on automation best practices and conduct training sessions What You'll Bring 4+ years of hands-on experience in quality assurance, testing methodologies, and system validation. 3+ years experience with CI/CD pipelines and automated testing integration, and testing tools (Jira, and other SaaS products) Strong understanding of Agile, DevOps, and CI/CD practices, including test automation frameworks and tools. Strong programming skills in Python, Java, JavaScript, or C# Experience testing across multiple technology stacks (databases, networks, applications, etc.) Familiarity with public cloud platforms (AWS) for development & testing environments Experience with modern front end and back end development (React, Angular, Node.js) and/or PTC Thingworx or similar platforms Experience designing and architecting cloud-based data pipelines and micro services Experience with databases & relational databases (PostgreSQL, MySQL) Experience with containerization (Docker) and serverless architecture Knowledge of Infrastructure-as-Code (IaC) & Ansible Strong knowledge of automation frameworks to enhance development workflows Strong understanding of security best practices and testing principles	https://www.mycareersfuture.gov.sg/job/sciences/software-test-engineer-hyundai-motor-group-innovation-center-singapore-c55dd9f2b5bf10414494b257a3d77eab?source=MCF&event=SuggestedJob	MCF-2026-0044488	Professional	4	Sciences / Laboratory / R&D	4000	8000	32	2026-01-22
36	Staff Software Engineer	COINBASE SINGAPORE PTE. LTD.	ONE MARINA BOULEVARD, 1 MARINA BOULEVARD 018989	2026-01-07	\N	3	$18,000to$25,000Monthly	We’re looking for Staff Software Engineers to balance the role of an individual contributor while also anchoring new projects, leading technical direction and mentoring other engineers on the team. We highly value individuals with intellectual curiosity and openness. We collaborate across the organization, helping our engineers think big and take risks while building a culture of diversity, positive energy and blameless truth-seeking. Our engineering team leverages a diverse tech stack and our focus is finding smart engineers who’ve worked on complex projects and we have all the trust you’d be able to pick up whatever tech necessary in the stack. What you’ll be doing: Architect and develop distributed systems Provide technical structure to teams and work closely with management and stakeholders to define strategic roadmaps Manage individual projects priorities, deadlines and deliverables with your technical expertise Mentor and train other team members on design techniques and coding standards Design and implement foundational infrastructure components used by every engineering team in production (e.g. dynamic configuration, secrets storage, container orchestration, etc) Write high quality, well tested code to meet the needs of your customers What we look for in you: 8+ years of experience in software engineering You’ve experienced architecting and developing solutions to ambiguous problems with significant impact You’re passionate about building an open financial system that brings the world together Nice to haves: You have gone through a rapid growth in your company (from 10 to 100s of engineers) You have experience with Blockchains (such as Bitcoin, Ethereum etc.) You have experience decomposing a large monolith into microservices You’ve worked with Golang, Ruby, Docker, Sinatra, Rails, Postgres You’ve built financial, high reliability or security systems	https://www.mycareersfuture.gov.sg/job/engineering/staff-software-engineer-coinbase-singapore-35ad078d12f6d91f39ef899533565cf3?source=MCF&event=SuggestedJob	MCF-2026-0035090	Senior Executive	8	Engineering	18000	25000	34	2026-01-21
1	Software Engineer	HYPOTENUSE TECHNOLOGIES PTE. LTD.	71 AYER RAJAH CRESCENT 139951	2026-01-11	\N	3	$4,000to$7,000Monthly	About us We’re building a new way for ecommerce brands to manage their product data and create content with it using AI—turning workflows that used to take months into days. On Hypotenuse AI, brands can store their product data, and have AI agents fill in missing details, edit their product images and write their content. Hypotenuse AI is impacting the entire ecommerce industry globally, with customers ranging from brands like Billabong and Crunchyroll to some of the largest department stores in US and Canada. We’re backed by top global investors like Y Combinator, January Capital and executives from Amazon, Shopback and other VCs/angels, and have an experienced team of hard-hitters with a background in AI research, ecommerce and top startups. Join us if you want to be part of the journey as we build a generational company reshaping AI & ecommerce! The role We’re looking for an experienced full stack engineer to join us as we scale and reshape how ecommerce brands work. We handle large amounts of data (millions of product records per customer), across many brands, and are constantly onboarding new customers fast—scaling up what we do is a key priority in this role. We don’t want code monkeys. In this role, you’ll be extremely hands on, spending the bulk of time rapidly building features, fixes and improvements, while working on a high level: scaling infra, architecting/designing new components and thinking about the product. Here are some examples of the types of problems that teammates in this role work on: designing and implementing a new image generation workflow and feature from start to end orchestrating and engineering context around AI models/LLMs to maximize performance (output quality, speed and reliability) optimizing database queries or frontend components to reduce generation time from X to Y rapidly shipping and iterating on new and core features scaling up our infrastructure to be able to handle high concurrency, high volume asynchronous jobs so it can handle a load of X in Y time influencing our current engineering practices and constantly improving them to increase dev speed, reduce bugs, improve code practices etc. You’ll work on features and applications that push the frontier of what’s possible today, setting the groundwork and solving problems from first principles to reshape how ecommerce brands work as an industry. To achieve that level of impact, we work intensely and move fast. Expect new features every few days. Expect hard work, long hours. Expect to build things that no one has done before. We thrive on speed and precision, coupled with a whole lot of new technology. Sound like you? We want engineers who can thrive in a startup; able to work in an extremely fast-paced environment, and can truly drive building features from scratch. We’re looking for engineers who: Own things end-to-end: we’re a startup. You aren’t here to just receive instructions. We want you to be a thinker and driver. Play a part in figuring out the features to build, the architecting of it, and driving it all the way to customer impact. Obsess over problems: if you love to dig deep into architecture and scaling issues, optimize queries, figuring out tricky bugs; if you obsess and have a constant curiosity to dig deep and learn, then we are your tribe. Are product minded: you think beyond just code. You understand the customer, problem statements, and are able to drive impact on a product-level. Bonus if you love interacting directly with users. Not all of the following are strict requirements, but experience and a strong foundation will help a long way: You've designed and built backend architectures (i.e. experience with AWS, designing APIs, components, database optimizations etc..), often needing to handle large amounts of data and concurrent or asynchronous jobs You're familiar with software engineering best practices (testing, logging/monitoring, deployments, event tracking etc..) and have worked with large codebases before Interest in AI (experience in AI and training AI models isn’t a requirement—you’ll learn a lot about that from our team here, but it is a bonus, and you need to have a strong interest and inclination for it) We're hiring across all experience levels — from fresh graduates to junior, senior, and lead software engineers. Note: this is an in-person role—only open to candidates in Singapore or those willing to relocate.	https://www.mycareersfuture.gov.sg/job/engineering/software-engineer-hypotenuse-technologies-e011d8bc79cc60419f21fec65bf39c38?source=MCF&event=SuggestedJob	MCF-2026-0062504	Fresh/entry level	0	Engineering, Information Technology	4000	7000	55	2026-02-10
\.


--
-- TOC entry 4099 (class 0 OID 20816)
-- Dependencies: 218
-- Data for Name: job_requirement_user; Type: TABLE DATA; Schema: public; Owner: techfestuser
--

COPY public.job_requirement_user (job_requirement_id, is_meet_requirement, "timestamp", user_id) FROM stdin;
853	f	2026-01-25 03:17:05.318146+08	1
854	f	2026-01-25 03:17:05.318146+08	1
855	f	2026-01-25 03:17:05.318146+08	1
856	f	2026-01-25 03:17:05.318146+08	1
857	f	2026-01-25 03:17:05.318146+08	1
858	f	2026-01-25 03:17:05.318146+08	1
859	t	2026-01-25 03:17:05.318146+08	1
860	f	2026-01-25 03:17:05.318146+08	1
861	f	2026-01-25 03:17:05.318146+08	1
862	f	2026-01-25 03:17:05.318146+08	1
863	f	2026-01-25 03:17:05.318146+08	1
864	f	2026-01-25 03:17:05.318146+08	1
865	f	2026-01-25 03:17:05.318146+08	1
866	f	2026-01-25 03:17:05.318146+08	1
867	f	2026-01-25 03:17:05.318146+08	1
868	f	2026-01-25 03:17:05.318146+08	1
869	f	2026-01-25 03:17:05.318146+08	1
870	f	2026-01-25 03:17:05.318146+08	1
871	f	2026-01-25 03:17:05.318146+08	1
872	f	2026-01-25 03:17:05.318146+08	1
873	t	2026-01-25 03:17:05.318146+08	1
874	t	2026-01-25 03:17:05.318146+08	1
875	t	2026-01-25 03:17:05.318146+08	1
876	t	2026-01-25 03:17:05.318146+08	1
877	t	2026-01-25 03:17:05.318146+08	1
878	f	2026-01-25 03:17:05.318146+08	1
879	f	2026-01-25 03:17:05.318146+08	1
880	f	2026-01-25 03:17:05.318146+08	1
881	f	2026-01-25 03:17:05.318146+08	1
882	t	2026-01-25 03:17:05.318146+08	1
883	t	2026-01-25 03:17:05.318146+08	1
884	f	2026-01-25 03:17:05.318146+08	1
885	t	2026-01-25 03:17:05.318146+08	1
886	t	2026-01-25 03:17:05.318146+08	1
887	t	2026-01-25 03:17:05.318146+08	1
888	t	2026-01-25 03:17:05.318146+08	1
889	t	2026-01-25 03:17:05.318146+08	1
890	f	2026-01-25 03:17:05.318146+08	1
891	t	2026-01-25 03:17:05.318146+08	1
892	f	2026-01-25 03:17:05.318146+08	1
893	t	2026-01-25 03:17:05.318146+08	1
894	t	2026-01-25 03:17:05.318146+08	1
895	t	2026-01-25 03:17:05.318146+08	1
896	t	2026-01-25 03:17:05.318146+08	1
897	t	2026-01-25 03:17:05.318146+08	1
898	t	2026-01-25 03:17:05.318146+08	1
899	t	2026-01-25 03:17:05.318146+08	1
900	t	2026-01-25 03:17:05.318146+08	1
901	f	2026-01-25 03:17:05.318146+08	1
902	f	2026-01-25 03:17:05.318146+08	1
903	t	2026-01-25 03:17:05.318146+08	1
904	f	2026-01-25 03:17:05.318146+08	1
905	t	2026-01-25 03:17:05.318146+08	1
906	t	2026-01-25 03:17:05.318146+08	1
907	t	2026-01-25 03:17:05.318146+08	1
908	t	2026-01-25 03:17:05.318146+08	1
909	t	2026-01-25 03:17:05.318146+08	1
910	f	2026-01-25 03:17:05.318146+08	1
911	f	2026-01-25 03:17:05.318146+08	1
912	t	2026-01-25 03:17:05.318146+08	1
913	t	2026-01-25 03:17:05.318146+08	1
914	t	2026-01-25 03:17:05.318146+08	1
915	t	2026-01-25 03:17:05.318146+08	1
916	t	2026-01-25 03:17:05.318146+08	1
917	t	2026-01-25 03:17:05.318146+08	1
918	t	2026-01-25 03:17:05.318146+08	1
919	t	2026-01-25 03:17:05.318146+08	1
920	f	2026-01-25 03:17:05.318146+08	1
921	t	2026-01-25 03:17:05.318146+08	1
922	f	2026-01-25 03:17:05.318146+08	1
923	t	2026-01-25 03:17:05.318146+08	1
924	t	2026-01-25 03:17:05.318146+08	1
723	f	2026-01-25 03:17:05.318146+08	1
724	f	2026-01-25 03:17:05.318146+08	1
725	f	2026-01-25 03:17:05.318146+08	1
726	f	2026-01-25 03:17:05.318146+08	1
727	f	2026-01-25 03:17:05.318146+08	1
728	f	2026-01-25 03:17:05.318146+08	1
729	f	2026-01-25 03:17:05.318146+08	1
730	t	2026-01-25 03:17:05.318146+08	1
731	f	2026-01-25 03:17:05.318146+08	1
732	t	2026-01-25 03:17:05.318146+08	1
733	f	2026-01-25 03:17:05.318146+08	1
734	f	2026-01-25 03:17:05.318146+08	1
735	t	2026-01-25 03:17:05.318146+08	1
736	f	2026-01-25 03:17:05.318146+08	1
737	t	2026-01-25 03:17:05.318146+08	1
738	t	2026-01-25 03:17:05.318146+08	1
739	t	2026-01-25 03:17:05.318146+08	1
740	f	2026-01-25 03:17:05.318146+08	1
741	f	2026-01-25 03:17:05.318146+08	1
742	f	2026-01-25 03:17:05.318146+08	1
743	f	2026-01-25 03:17:05.318146+08	1
744	t	2026-01-25 03:17:05.318146+08	1
745	t	2026-01-25 03:17:05.318146+08	1
746	t	2026-01-25 03:17:05.318146+08	1
747	f	2026-01-25 03:17:05.318146+08	1
748	f	2026-01-25 03:17:05.318146+08	1
749	f	2026-01-25 03:17:05.318146+08	1
750	f	2026-01-25 03:17:05.318146+08	1
751	t	2026-01-25 03:17:05.318146+08	1
752	t	2026-01-25 03:17:05.318146+08	1
753	f	2026-01-25 03:17:05.318146+08	1
754	f	2026-01-25 03:17:05.318146+08	1
755	t	2026-01-25 03:17:05.318146+08	1
756	t	2026-01-25 03:17:05.318146+08	1
757	t	2026-01-25 03:17:05.318146+08	1
758	f	2026-01-25 03:17:05.318146+08	1
759	f	2026-01-25 03:17:05.318146+08	1
760	f	2026-01-25 03:17:05.318146+08	1
761	f	2026-01-25 03:17:05.318146+08	1
762	t	2026-01-25 03:17:05.318146+08	1
763	t	2026-01-25 03:17:05.318146+08	1
764	t	2026-01-25 03:17:05.318146+08	1
765	t	2026-01-25 03:17:05.318146+08	1
766	f	2026-01-25 03:17:05.318146+08	1
767	f	2026-01-25 03:17:05.318146+08	1
768	f	2026-01-25 03:17:05.318146+08	1
769	f	2026-01-25 03:17:05.318146+08	1
770	f	2026-01-25 03:17:05.318146+08	1
771	f	2026-01-25 03:17:05.318146+08	1
772	f	2026-01-25 03:17:05.318146+08	1
773	f	2026-01-25 03:17:05.318146+08	1
774	f	2026-01-25 03:17:05.318146+08	1
775	f	2026-01-25 03:17:05.318146+08	1
925	t	2026-01-25 03:17:05.318146+08	1
926	t	2026-01-25 03:17:05.318146+08	1
927	t	2026-01-25 03:17:05.318146+08	1
928	t	2026-01-25 03:17:05.318146+08	1
929	t	2026-01-25 03:17:05.318146+08	1
930	t	2026-01-25 03:17:05.318146+08	1
931	t	2026-01-25 03:17:05.318146+08	1
932	t	2026-01-25 03:17:05.318146+08	1
933	t	2026-01-25 03:17:05.318146+08	1
934	f	2026-01-25 03:17:05.318146+08	1
935	f	2026-01-25 03:17:05.318146+08	1
936	f	2026-01-25 03:17:05.318146+08	1
937	t	2026-01-25 03:17:05.318146+08	1
776	t	2026-01-25 03:17:05.318146+08	1
777	f	2026-01-25 03:17:05.318146+08	1
778	f	2026-01-25 03:17:05.318146+08	1
779	t	2026-01-25 03:17:05.318146+08	1
780	t	2026-01-25 03:17:05.318146+08	1
781	t	2026-01-25 03:17:05.318146+08	1
782	t	2026-01-25 03:17:05.318146+08	1
783	f	2026-01-25 03:17:05.318146+08	1
784	f	2026-01-25 03:17:05.318146+08	1
785	f	2026-01-25 03:17:05.318146+08	1
786	f	2026-01-25 03:17:05.318146+08	1
787	t	2026-01-25 03:17:05.318146+08	1
788	f	2026-01-25 03:17:05.318146+08	1
789	t	2026-01-25 03:17:05.318146+08	1
790	t	2026-01-25 03:17:05.318146+08	1
791	f	2026-01-25 03:17:05.318146+08	1
792	f	2026-01-25 03:17:05.318146+08	1
793	t	2026-01-25 03:17:05.318146+08	1
794	t	2026-01-25 03:17:05.318146+08	1
795	f	2026-01-25 03:17:05.318146+08	1
796	f	2026-01-25 03:17:05.318146+08	1
797	f	2026-01-25 03:17:05.318146+08	1
798	f	2026-01-25 03:17:05.318146+08	1
799	t	2026-01-25 03:17:05.318146+08	1
800	f	2026-01-25 03:17:05.318146+08	1
801	f	2026-01-25 03:17:05.318146+08	1
802	t	2026-01-25 03:17:05.318146+08	1
803	t	2026-01-25 03:17:05.318146+08	1
804	t	2026-01-25 03:17:05.318146+08	1
805	t	2026-01-25 03:17:05.318146+08	1
806	f	2026-01-25 03:17:05.318146+08	1
807	f	2026-01-25 03:17:05.318146+08	1
808	t	2026-01-25 03:17:05.318146+08	1
809	t	2026-01-25 03:17:05.318146+08	1
810	t	2026-01-25 03:17:05.318146+08	1
811	t	2026-01-25 03:17:05.318146+08	1
812	t	2026-01-25 03:17:05.318146+08	1
813	t	2026-01-25 03:17:05.318146+08	1
814	f	2026-01-25 03:17:05.318146+08	1
815	f	2026-01-25 03:17:05.318146+08	1
816	f	2026-01-25 03:17:05.318146+08	1
817	t	2026-01-25 03:17:05.318146+08	1
818	f	2026-01-25 03:17:05.318146+08	1
819	f	2026-01-25 03:17:05.318146+08	1
820	t	2026-01-25 03:17:05.318146+08	1
821	t	2026-01-25 03:17:05.318146+08	1
822	f	2026-01-25 03:17:05.318146+08	1
823	f	2026-01-25 03:17:05.318146+08	1
824	t	2026-01-25 03:17:05.318146+08	1
825	f	2026-01-25 03:17:05.318146+08	1
826	f	2026-01-25 03:17:05.318146+08	1
827	t	2026-01-25 03:17:05.318146+08	1
828	t	2026-01-25 03:17:05.318146+08	1
829	t	2026-01-25 03:17:05.318146+08	1
830	f	2026-01-25 03:17:05.318146+08	1
831	f	2026-01-25 03:17:05.318146+08	1
832	f	2026-01-25 03:17:05.318146+08	1
833	t	2026-01-25 03:17:05.318146+08	1
834	f	2026-01-25 03:17:05.318146+08	1
835	t	2026-01-25 03:17:05.318146+08	1
836	f	2026-01-25 03:17:05.318146+08	1
837	t	2026-01-25 03:17:05.318146+08	1
838	f	2026-01-25 03:17:05.318146+08	1
839	t	2026-01-25 03:17:05.318146+08	1
840	f	2026-01-25 03:17:05.318146+08	1
841	t	2026-01-25 03:17:05.318146+08	1
842	t	2026-01-25 03:17:05.318146+08	1
843	t	2026-01-25 03:17:05.318146+08	1
844	t	2026-01-25 03:17:05.318146+08	1
845	t	2026-01-25 03:17:05.318146+08	1
846	f	2026-01-25 03:17:05.318146+08	1
847	f	2026-01-25 03:17:05.318146+08	1
848	f	2026-01-25 03:17:05.318146+08	1
849	t	2026-01-25 03:17:05.318146+08	1
850	t	2026-01-25 03:17:05.318146+08	1
851	t	2026-01-25 03:17:05.318146+08	1
852	t	2026-01-25 03:17:05.318146+08	1
\.


--
-- TOC entry 4098 (class 0 OID 20791)
-- Dependencies: 217
-- Data for Name: job_requirements; Type: TABLE DATA; Schema: public; Owner: techfestuser
--

COPY public.job_requirements (id, job_id, description, "timestamp") FROM stdin;
723	20	8–10 years HR tech	2026-01-24 23:40:00.222451+08
724	20	Workforce management expertise	2026-01-24 23:40:00.25054+08
725	20	Workday HCM support	2026-01-24 23:40:00.278562+08
726	20	APAC compliance knowledge	2026-01-24 23:40:00.30378+08
727	20	Vendor and team leadership	2026-01-24 23:40:00.329676+08
728	20	Mandarin and English fluency	2026-01-24 23:40:00.356906+08
729	25	Supply chain logistics experience	2026-01-24 23:40:01.969792+08
730	25	Requirements and process analysis	2026-01-24 23:40:01.998133+08
731	25	Project management leadership	2026-01-24 23:40:02.027064+08
732	25	Stakeholder influence and communication	2026-01-24 23:40:02.055426+08
733	25	Agile/Scrum preferred certifications	2026-01-24 23:40:02.081465+08
734	25	Oracle SCM knowledge desirable	2026-01-24 23:40:02.108348+08
735	26	Create test cases, artefacts	2026-01-24 23:40:03.741466+08
736	26	Maintain requirement traceability matrix	2026-01-24 23:40:03.77464+08
737	26	Prepare test data (SQL)	2026-01-24 23:40:03.808808+08
738	26	Execute manual, automated tests	2026-01-24 23:40:03.837531+08
739	26	Analyze results, report bugs	2026-01-24 23:40:03.860843+08
740	26	Use JIRA/TestRail, Selenium/Tosca	2026-01-24 23:40:03.889805+08
741	27	Deliver actionable product insights	2026-01-24 23:40:05.480953+08
742	27	Conduct market opportunity analysis	2026-01-24 23:40:05.511216+08
743	27	Run user interviews research	2026-01-24 23:40:05.538011+08
744	27	Define metrics and dashboards	2026-01-24 23:40:05.572338+08
745	27	Influence stakeholders communicate effectively	2026-01-24 23:40:05.607774+08
746	27	Partner end-to-end product teams	2026-01-24 23:40:05.63936+08
747	11	Develop semiconductor equipment software	2026-01-24 23:40:07.11629+08
748	11	C++ embedded systems proficiency	2026-01-24 23:40:07.272864+08
749	11	Real-time control automation	2026-01-24 23:40:07.30581+08
750	11	Hardware/mechanical integration collaboration	2026-01-24 23:40:07.335466+08
751	11	Testing debugging optimization	2026-01-24 23:40:07.366749+08
752	11	Degree in relevant field	2026-01-24 23:40:07.395036+08
753	17	Support operations project management	2026-01-24 23:40:08.857594+08
754	17	Administrative support for departments	2026-01-24 23:40:08.886525+08
755	17	Coordinate cross-functional stakeholders	2026-01-24 23:40:08.915868+08
756	17	Prepare status updates reports	2026-01-24 23:40:08.945589+08
757	17	Microsoft Office basic skills	2026-01-24 23:40:08.978066+08
758	17	Able to start immediately	2026-01-24 23:40:09.012864+08
759	33	10+ years SAP experience	2026-01-24 23:40:10.498727+08
760	33	Banking industry experience	2026-01-24 23:40:10.531389+08
761	33	End-to-end SAP implementations	2026-01-24 23:40:10.5625+08
762	33	Financial data understanding	2026-01-24 23:40:10.597464+08
763	33	Data analysis and profiling	2026-01-24 23:40:10.630169+08
764	33	Workshop facilitation and communication	2026-01-24 23:40:10.664201+08
765	31	IT degree or equivalent	2026-01-24 23:40:13.260927+08
766	31	5–8 years Windows servers	2026-01-24 23:40:13.290573+08
767	31	Microsoft admin expertise	2026-01-24 23:40:13.318656+08
768	31	Backup and log analysis	2026-01-24 23:40:13.348307+08
769	31	Cisco networking configurations	2026-01-24 23:40:13.378229+08
770	31	Multi-site incident support	2026-01-24 23:40:13.41053+08
771	34	IT invoice processing support	2026-01-24 23:40:15.005717+08
772	34	Month-end time booking	2026-01-24 23:40:15.036825+08
773	34	IT financial reporting support	2026-01-24 23:40:15.068964+08
774	34	Personnel on/off-boarding coordination	2026-01-24 23:40:15.102269+08
775	34	Contract database maintenance	2026-01-24 23:40:15.131703+08
776	34	Excel proficiency, organized communication	2026-01-24 23:40:15.159873+08
777	12	Low-latency trading systems	2026-01-24 23:40:16.844896+08
778	12	Market data components	2026-01-24 23:40:16.879616+08
779	12	Order management services	2026-01-24 23:40:16.910529+08
780	12	Linux performance tuning	2026-01-24 23:40:16.941093+08
781	12	Concurrency and multithreading	2026-01-24 23:40:16.96981+08
782	12	Collaborate with quants/traders	2026-01-24 23:40:17.002481+08
783	10	Develop semiconductor equipment software	2026-01-24 23:40:18.588647+08
784	10	Motion control, automation, data acquisition	2026-01-24 23:40:18.620499+08
785	10	Real-time embedded C++ proficiency	2026-01-24 23:40:18.65627+08
786	10	Hardware/mechanical integration collaboration	2026-01-24 23:40:18.689373+08
787	10	Testing, debugging, optimization skills	2026-01-24 23:40:18.721809+08
788	10	AI/ML or vision bonus	2026-01-24 23:40:18.764977+08
789	18	Process review and optimisation	2026-01-24 23:40:20.351631+08
790	18	Automation and tech integration	2026-01-24 23:40:20.380529+08
791	18	Team leadership and mentoring	2026-01-24 23:40:20.411836+08
792	18	Operations-focused product management	2026-01-24 23:40:20.446476+08
793	18	Adaptable, collaborative problem-solver	2026-01-24 23:40:20.475481+08
794	18	Continuous learning mindset	2026-01-24 23:40:20.515786+08
795	2	5+ years software development	2026-01-24 23:40:22.279359+08
796	2	Instrument control software experience	2026-01-24 23:40:22.307714+08
797	2	C/C#/ .NET proficiency	2026-01-24 23:40:22.335025+08
798	2	Real-time multithreading systems	2026-01-24 23:40:22.363911+08
799	2	Agile cross-functional collaboration	2026-01-24 23:40:22.396067+08
800	2	On-site availability required	2026-01-24 23:40:22.425964+08
801	15	7+ years software development	2026-01-24 23:40:24.425388+08
802	15	Design and develop software	2026-01-24 23:40:24.454875+08
803	15	Analyze user needs	2026-01-24 23:40:24.48134+08
804	15	Update and enhance software	2026-01-24 23:40:24.514412+08
805	15	Direct testing and validation	2026-01-24 23:40:24.545219+08
806	15	Integrate hardware and software	2026-01-24 23:40:24.57359+08
807	13	5+ years automation engineering	2026-01-24 23:40:26.223596+08
808	13	Python, Java, SQL, Shell	2026-01-24 23:40:26.251639+08
809	13	Ansible, GitHub, CI/CD	2026-01-24 23:40:26.279469+08
810	13	ETL pipelines, job scheduling	2026-01-24 23:40:26.306522+08
811	13	Linux production support, monitoring	2026-01-24 23:40:26.33315+08
812	13	Cloud platforms, APIs, Kafka	2026-01-24 23:40:26.365459+08
813	21	2+ years software testing	2026-01-24 23:40:27.803346+08
814	21	Draft acceptance test procedures	2026-01-24 23:40:27.834858+08
815	21	Collaborate with software engineers	2026-01-24 23:40:27.86607+08
816	21	Write user manuals	2026-01-24 23:40:27.893828+08
817	21	Engineering diploma or degree	2026-01-24 23:40:27.924817+08
818	5	Design crypto derivatives protocol	2026-01-24 23:40:29.64331+08
819	5	Develop APIs and SDKs	2026-01-24 23:40:29.666904+08
820	5	Own monitoring and analytics	2026-01-24 23:40:29.69155+08
821	5	5+ years backend engineering	2026-01-24 23:40:29.716246+08
822	5	Solidity and cryptography skills	2026-01-24 23:40:29.740454+08
823	5	Blockchain, AWS/Kubernetes expertise	2026-01-24 23:40:29.764565+08
824	19	Software design and delivery	2026-01-24 23:40:31.283125+08
825	19	Mentor junior engineers	2026-01-24 23:40:31.427348+08
826	19	Testing guidelines development	2026-01-24 23:40:31.456894+08
827	19	Data analysis and metrics	2026-01-24 23:40:31.483327+08
828	19	Track and report progress	2026-01-24 23:40:31.514784+08
829	19	Strong teamwork communication	2026-01-24 23:40:31.545732+08
830	32	First/second-line IT support	2026-01-24 23:40:33.028204+08
831	32	Maintain servers and networks	2026-01-24 23:40:33.057098+08
832	32	Support legal applications	2026-01-24 23:40:33.086406+08
833	32	Implement security policies	2026-01-24 23:40:33.118677+08
834	32	Onboarding and user training	2026-01-24 23:40:33.149109+08
835	32	2+ years IT experience	2026-01-24 23:40:33.178321+08
836	24	Install/support IT infrastructure	2026-01-24 23:40:35.587816+08
837	24	Windows/Unix/Linux administration	2026-01-24 23:40:35.620346+08
838	24	Virtualization (VMware/Hyper-V)	2026-01-24 23:40:35.652458+08
839	24	Troubleshooting and root-cause analysis	2026-01-24 23:40:35.682274+08
840	24	Networking: VPN/firewalls/routers/switches	2026-01-24 23:40:35.712238+08
841	24	IT services: AD/DNS/DHCP	2026-01-24 23:40:35.745225+08
842	8	Full stack engineering experience	2026-01-24 23:40:37.328441+08
843	8	End-to-end feature ownership	2026-01-24 23:40:37.362455+08
844	8	Scale high-volume systems	2026-01-24 23:40:37.394364+08
845	8	AWS, APIs, databases	2026-01-24 23:40:37.428971+08
846	8	Fast-paced startup mindset	2026-01-24 23:40:37.472415+08
847	8	Singapore in-person/relocate	2026-01-24 23:40:37.515786+08
848	28	Graduating in 2027	2026-01-24 23:40:39.376455+08
849	28	Strong coding fundamentals	2026-01-24 23:40:39.410623+08
850	28	Data structures familiarity	2026-01-24 23:40:39.444362+08
851	28	Learn languages quickly	2026-01-24 23:40:39.480241+08
852	28	Collaborate cross-functionally	2026-01-24 23:40:39.5143+08
853	28	Singapore work authorization preferred	2026-01-24 23:40:39.547344+08
854	30	End-user hardware/software support	2026-01-24 23:40:41.223419+08
855	30	Ticketing and SLA compliance	2026-01-24 23:40:41.256995+08
856	30	MDM mobility administration	2026-01-24 23:40:41.287983+08
857	30	Windows endpoint management	2026-01-24 23:40:41.319827+08
858	30	Vendor stakeholder coordination	2026-01-24 23:40:41.353712+08
859	30	Project operations experience	2026-01-24 23:40:41.387305+08
860	6	7+ years software engineering	2026-01-24 23:40:42.960761+08
861	6	QKD domain expertise	2026-01-24 23:40:42.994292+08
862	6	Lead small engineering team	2026-01-24 23:40:43.031235+08
863	6	KMS/QKD-enabled KMS development	2026-01-24 23:40:43.071358+08
864	6	C++/Python/Java proficiency	2026-01-24 23:40:43.099779+08
865	6	Space/non-terrestrial systems experience	2026-01-24 23:40:43.137135+08
866	29	Diploma in IT	2026-01-24 23:40:45.110528+08
867	29	1–2 years desktop support	2026-01-24 23:40:45.142356+08
868	29	On-site helpdesk troubleshooting	2026-01-24 23:40:45.175442+08
869	29	Basic networking knowledge	2026-01-24 23:40:45.207845+08
870	29	Active Directory, GPO administration	2026-01-24 23:40:45.237328+08
871	29	Vendor and client coordination	2026-01-24 23:40:45.427449+08
872	16	Manual test case execution	2026-01-24 23:40:47.261167+08
873	16	Automation scripting maintenance	2026-01-24 23:40:47.294992+08
874	16	Performance analysis monitoring	2026-01-24 23:40:47.327458+08
875	16	Python programming background	2026-01-24 23:40:47.356337+08
876	16	Strong communication and teamwork	2026-01-24 23:40:47.388363+08
877	16	Detail-oriented problem solving	2026-01-24 23:40:47.415886+08
878	36	8+ years software engineering	2026-01-24 23:40:49.002455+08
879	36	Architect distributed systems	2026-01-24 23:40:49.034551+08
880	36	Lead technical direction	2026-01-24 23:40:49.063899+08
881	36	Mentor and train engineers	2026-01-24 23:40:49.094886+08
882	36	Design foundational infrastructure	2026-01-24 23:40:49.126853+08
883	36	Write well-tested code	2026-01-24 23:40:49.157823+08
884	4	8–10 years full-stack	2026-01-24 23:40:50.844925+08
885	4	React/Next.js and Java/TypeScript/Go	2026-01-24 23:40:50.876787+08
886	4	Technical strategy and roadmaps	2026-01-24 23:40:50.907949+08
887	4	Cross-functional collaboration and delivery	2026-01-24 23:40:50.939485+08
888	4	Lead, mentor, build alignment	2026-01-24 23:40:50.974219+08
889	4	Scale high-availability systems	2026-01-24 23:40:51.006479+08
890	23	8+ years software experience	2026-01-24 23:40:52.892181+08
891	23	Distributed systems backend development	2026-01-24 23:40:52.928969+08
892	23	Blockchain, DeFi, EVM	2026-01-24 23:40:52.96457+08
893	23	Java, JavaScript, TypeScript	2026-01-24 23:40:52.999243+08
894	23	SSDLC, TDD, CI/CD	2026-01-24 23:40:53.032406+08
895	23	Cross-functional agile collaboration	2026-01-24 23:40:53.06517+08
896	1	Full-stack engineering experience	2026-01-24 23:40:54.630719+08
897	1	End-to-end feature ownership	2026-01-24 23:40:54.655393+08
898	1	Scale high-volume data	2026-01-24 23:40:54.678437+08
899	1	Backend architecture and AWS	2026-01-24 23:40:54.704142+08
900	1	Product-minded problem solving	2026-01-24 23:40:54.73285+08
901	1	Singapore in-person/relocate	2026-01-24 23:40:54.758781+08
902	22	0–3 years fullstack experience	2026-01-24 23:40:56.107621+08
903	22	Backend language proficiency	2026-01-24 23:40:56.137492+08
904	22	Frontend framework proficiency	2026-01-24 23:40:56.168861+08
905	22	RESTful API development	2026-01-24 23:40:56.199655+08
906	22	Cloud and secure coding	2026-01-24 23:40:56.232959+08
907	22	Agile and DevSecOps exposure	2026-01-24 23:40:56.260823+08
908	3	End-to-end architecture ownership	2026-01-24 23:40:57.910808+08
909	3	Translate business requirements	2026-01-24 23:40:57.945792+08
910	3	Enterprise/cloud solution design	2026-01-24 23:40:57.988879+08
911	3	Salesforce platform expertise	2026-01-24 23:40:58.019935+08
912	3	Integration and API design	2026-01-24 23:40:58.050746+08
913	3	Review designs and code	2026-01-24 23:40:58.082727+08
914	14	Plan design implement systems	2026-01-24 23:40:59.648934+08
915	14	Distributed high-concurrency architecture	2026-01-24 23:40:59.6724+08
916	14	Java proficiency required	2026-01-24 23:40:59.694738+08
917	14	Microservices component development	2026-01-24 23:40:59.716776+08
918	14	HTTP TCP/IP REST knowledge	2026-01-24 23:40:59.741439+08
919	14	Team leadership coding standards	2026-01-24 23:40:59.766278+08
920	35	4+ years QA testing	2026-01-24 23:41:01.703363+08
921	35	CI/CD test integration	2026-01-24 23:41:01.855736+08
922	35	Automation frameworks: Selenium/Playwright	2026-01-24 23:41:01.886587+08
923	35	Strong programming skills	2026-01-24 23:41:01.918514+08
924	35	Agile/DevOps collaboration	2026-01-24 23:41:01.958119+08
925	35	Cloud, Docker, IaC basics	2026-01-24 23:41:01.991952+08
926	9	Computer science degree	2026-01-24 23:41:03.440915+08
927	9	Algorithms and data structures	2026-01-24 23:41:03.474607+08
928	9	C#, C++, or Java	2026-01-24 23:41:03.504491+08
929	9	Backend development exposure	2026-01-24 23:41:03.536451+08
930	9	Software architecture fundamentals	2026-01-24 23:41:03.568591+08
931	9	Portfolio of projects	2026-01-24 23:41:03.596055+08
932	7	Low-latency systems experience	2026-01-24 23:41:05.386446+08
933	7	Linux performance tuning	2026-01-24 23:41:05.422882+08
934	7	Concurrency and multithreading	2026-01-24 23:41:05.452798+08
935	7	Trading system components	2026-01-24 23:41:05.48591+08
936	7	Collaborate with quants/traders	2026-01-24 23:41:05.517972+08
937	7	Enforce coding standards	2026-01-24 23:41:05.549156+08
\.


--
-- TOC entry 4096 (class 0 OID 20774)
-- Dependencies: 215
-- Data for Name: user_job_scoring; Type: TABLE DATA; Schema: public; Owner: techfestuser
--

COPY public.user_job_scoring (user_id, job_id, match_score, hire_score, interest_score, "timestamp") FROM stdin;
1	18	34	38	42	2026-01-25 03:21:09.311206+08
1	13	68	60	64	2026-01-25 03:21:09.73763+08
1	15	62	48	57	2026-01-25 03:21:09.37569+08
1	1	72	58	52	2026-01-25 03:21:14.410551+08
1	4	62	45	58	2026-01-25 03:21:14.389977+08
1	9	78	74	52	2026-01-25 03:21:15.858945+08
1	7	58	52	55	2026-01-25 03:21:16.085169+08
1	33	2	1	5	2026-01-25 03:21:16.483025+08
1	12	58	52	63	2026-01-25 03:21:16.911201+08
1	27	22	18	25	2026-01-25 03:21:16.426327+08
1	2	38	42	45	2026-01-25 03:21:17.269625+08
1	8	72	63	58	2026-01-25 03:21:17.525379+08
1	32	28	22	30	2026-01-25 03:21:17.81764+08
1	6	22	18	30	2026-01-25 03:21:17.7053+08
1	22	66	58	45	2026-01-25 03:21:18.210262+08
1	14	88	82	86	2026-01-25 03:21:18.448059+08
1	35	62	55	58	2026-01-25 03:21:19.731551+08
1	23	58	42	62	2026-01-25 03:21:21.197492+08
1	31	28	22	34	2026-01-25 03:17:01.567395+08
1	26	38	34	27	2026-01-25 03:17:01.566566+08
1	25	12	8	18	2026-01-25 03:17:01.755205+08
1	19	74	68	55	2026-01-25 03:17:01.740213+08
1	5	56	42	63	2026-01-25 03:17:01.893276+08
1	36	68	52	63	2026-01-25 03:17:01.900887+08
1	29	12	8	10	2026-01-25 03:17:01.901361+08
1	34	12	8	10	2026-01-25 03:17:01.791393+08
1	20	12	8	15	2026-01-25 03:17:02.627057+08
1	11	42	38	55	2026-01-25 03:17:02.734358+08
1	17	3	2	5	2026-01-25 03:17:02.856148+08
1	24	28	34	22	2026-01-25 03:17:02.998572+08
1	21	48	45	30	2026-01-25 03:17:02.984093+08
1	28	52	28	60	2026-01-25 03:17:03.025947+08
1	3	62	45	52	2026-01-25 03:17:03.051794+08
1	16	62	55	48	2026-01-25 03:17:03.111585+08
1	30	18	12	22	2026-01-25 03:17:03.032317+08
1	10	44	38	42	2026-01-25 03:17:02.755842+08
\.


--
-- TOC entry 4092 (class 0 OID 20714)
-- Dependencies: 211
-- Data for Name: workplace_model; Type: TABLE DATA; Schema: public; Owner: techfestuser
--

COPY public.workplace_model (id, name) FROM stdin;
\.


--
-- TOC entry 4106 (class 0 OID 0)
-- Dependencies: 203
-- Name: refresh_token_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: techfestuser
--

SELECT pg_catalog.setval('auth.refresh_token_id_seq', 34, true);


--
-- TOC entry 4107 (class 0 OID 0)
-- Dependencies: 205
-- Name: role_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: techfestuser
--

SELECT pg_catalog.setval('auth.role_id_seq', 2, true);


--
-- TOC entry 4108 (class 0 OID 0)
-- Dependencies: 201
-- Name: user_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: techfestuser
--

SELECT pg_catalog.setval('auth.user_id_seq', 3, true);


--
-- TOC entry 4109 (class 0 OID 0)
-- Dependencies: 212
-- Name: employment_type_id_seq; Type: SEQUENCE SET; Schema: public; Owner: techfestuser
--

SELECT pg_catalog.setval('public.employment_type_id_seq', 7, true);


--
-- TOC entry 4110 (class 0 OID 0)
-- Dependencies: 208
-- Name: job_id_seq; Type: SEQUENCE SET; Schema: public; Owner: techfestuser
--

SELECT pg_catalog.setval('public.job_id_seq', 36, true);


--
-- TOC entry 4111 (class 0 OID 0)
-- Dependencies: 216
-- Name: job_requirements_id_seq; Type: SEQUENCE SET; Schema: public; Owner: techfestuser
--

SELECT pg_catalog.setval('public.job_requirements_id_seq', 937, true);


--
-- TOC entry 4112 (class 0 OID 0)
-- Dependencies: 210
-- Name: workplace_model_id_seq; Type: SEQUENCE SET; Schema: public; Owner: techfestuser
--

SELECT pg_catalog.setval('public.workplace_model_id_seq', 1, false);


--
-- TOC entry 3921 (class 2606 OID 20669)
-- Name: refresh_token refresh_token_pkey; Type: CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.refresh_token
    ADD CONSTRAINT refresh_token_pkey PRIMARY KEY (id);


--
-- TOC entry 3923 (class 2606 OID 20681)
-- Name: role role_pkey; Type: CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.role
    ADD CONSTRAINT role_pkey PRIMARY KEY (id);


--
-- TOC entry 3919 (class 2606 OID 20657)
-- Name: user user_pkey; Type: CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth."user"
    ADD CONSTRAINT user_pkey PRIMARY KEY (id);


--
-- TOC entry 3925 (class 2606 OID 20691)
-- Name: user_role user_role_pkey; Type: CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.user_role
    ADD CONSTRAINT user_role_pkey PRIMARY KEY (user_id, role_id);


--
-- TOC entry 3933 (class 2606 OID 20763)
-- Name: application application_pkey; Type: CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.application
    ADD CONSTRAINT application_pkey PRIMARY KEY (user_id, job_id);


--
-- TOC entry 3931 (class 2606 OID 20731)
-- Name: employment_type employment_type_pkey; Type: CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.employment_type
    ADD CONSTRAINT employment_type_pkey PRIMARY KEY (id);


--
-- TOC entry 3927 (class 2606 OID 20711)
-- Name: job job_pkey; Type: CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.job
    ADD CONSTRAINT job_pkey PRIMARY KEY (id);


--
-- TOC entry 3939 (class 2606 OID 20820)
-- Name: job_requirement_user job_requirement_user_pkey; Type: CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.job_requirement_user
    ADD CONSTRAINT job_requirement_user_pkey PRIMARY KEY (job_requirement_id, user_id);


--
-- TOC entry 3937 (class 2606 OID 20798)
-- Name: job_requirements job_requirements_pkey; Type: CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.job_requirements
    ADD CONSTRAINT job_requirements_pkey PRIMARY KEY (id);


--
-- TOC entry 3935 (class 2606 OID 20778)
-- Name: user_job_scoring user_job_scoring_pkey; Type: CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.user_job_scoring
    ADD CONSTRAINT user_job_scoring_pkey PRIMARY KEY (user_id, job_id);


--
-- TOC entry 3929 (class 2606 OID 20721)
-- Name: workplace_model workplace_model_pkey; Type: CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.workplace_model
    ADD CONSTRAINT workplace_model_pkey PRIMARY KEY (id);


--
-- TOC entry 3940 (class 2606 OID 20670)
-- Name: refresh_token refresh_token_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.refresh_token
    ADD CONSTRAINT refresh_token_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth."user"(id);


--
-- TOC entry 3941 (class 2606 OID 20697)
-- Name: user_role user_role_role_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.user_role
    ADD CONSTRAINT user_role_role_id_fkey FOREIGN KEY (role_id) REFERENCES auth.role(id);


--
-- TOC entry 3942 (class 2606 OID 20692)
-- Name: user_role user_role_user_id_fkey; Type: FK CONSTRAINT; Schema: auth; Owner: techfestuser
--

ALTER TABLE ONLY auth.user_role
    ADD CONSTRAINT user_role_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth."user"(id);


--
-- TOC entry 3945 (class 2606 OID 20769)
-- Name: application application_job_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.application
    ADD CONSTRAINT application_job_id_fkey FOREIGN KEY (job_id) REFERENCES public.job(id) NOT VALID;


--
-- TOC entry 3946 (class 2606 OID 20764)
-- Name: application application_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.application
    ADD CONSTRAINT application_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth."user"(id) NOT VALID;


--
-- TOC entry 3943 (class 2606 OID 20737)
-- Name: job job_employment_type_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.job
    ADD CONSTRAINT job_employment_type_id_fkey FOREIGN KEY (employment_type_id) REFERENCES public.employment_type(id) NOT VALID;


--
-- TOC entry 3950 (class 2606 OID 20821)
-- Name: job_requirement_user job_requirement_user_job_requirement_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.job_requirement_user
    ADD CONSTRAINT job_requirement_user_job_requirement_id_fkey FOREIGN KEY (job_requirement_id) REFERENCES public.job_requirements(id);


--
-- TOC entry 3951 (class 2606 OID 20826)
-- Name: job_requirement_user job_requirement_user_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.job_requirement_user
    ADD CONSTRAINT job_requirement_user_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth."user"(id);


--
-- TOC entry 3949 (class 2606 OID 20799)
-- Name: job_requirements job_requirements_job_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.job_requirements
    ADD CONSTRAINT job_requirements_job_id_fkey FOREIGN KEY (job_id) REFERENCES public.job(id);


--
-- TOC entry 3944 (class 2606 OID 20732)
-- Name: job job_workplace_model_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.job
    ADD CONSTRAINT job_workplace_model_id_fkey FOREIGN KEY (workplace_model_id) REFERENCES public.workplace_model(id) NOT VALID;


--
-- TOC entry 3947 (class 2606 OID 20784)
-- Name: user_job_scoring user_job_scoring_job_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.user_job_scoring
    ADD CONSTRAINT user_job_scoring_job_id_fkey FOREIGN KEY (job_id) REFERENCES public.job(id);


--
-- TOC entry 3948 (class 2606 OID 20779)
-- Name: user_job_scoring user_job_scoring_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: techfestuser
--

ALTER TABLE ONLY public.user_job_scoring
    ADD CONSTRAINT user_job_scoring_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth."user"(id);


--
-- TOC entry 4105 (class 0 OID 0)
-- Dependencies: 4
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: postgres
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;
GRANT ALL ON SCHEMA public TO PUBLIC;


-- Completed on 2026-01-25 03:33:43 +08

--
-- PostgreSQL database dump complete
--

