import streamlit as st
from datetime import datetime
from dateutil.relativedelta import relativedelta
import random
import os
import folium
from streamlit_folium import st_folium

# --- CONFIGURACIÓN DE LA PÁGINA ---
st.set_page_config(
    page_title="Para el Amor de mi Vida | 14 de Marzo ❤️",
    page_icon="🌹",
    layout="centered"
)

# --- ESTÉTICA Y DECORACIÓN ROMÁNTICA (CSS) ---
st.markdown("""
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Poppins:wght@300;400;500;600&display=swap');

    /* Fondo degradado cálido y nítido */
    .stApp {
        background: linear-gradient(135deg, #FFF5F5 0%, #FDECEF 50%, #F9E4E8 100%) !important;
        font-family: 'Poppins', sans-serif;
        color: #3D1E26 !important;
    }

    /* Ocultar barra superior de Streamlit para que parezca una web real */
    header[data-testid="stHeader"] {
        background: transparent !important;
    }
    #MainMenu {visibility: hidden;}
    footer {visibility: hidden;}

    /* Encabezado tipo tarjeta hero */
    .hero-box {
        background: rgba(255, 255, 255, 0.92);
        border-radius: 24px;
        padding: 38px 25px;
        text-align: center;
        box-shadow: 0 12px 32px rgba(158, 42, 71, 0.12);
        border: 1px solid #F7D6DE;
        margin-bottom: 28px;
    }

    .titulo-principal {
        font-family: 'Playfair Display', serif;
        color: #9E2A47 !important;
        font-size: 3.1em;
        font-weight: 700;
        margin: 0;
        letter-spacing: -0.5px;
    }

    .badge-fecha {
        display: inline-block;
        background: linear-gradient(90deg, #D9536F, #9E2A47);
        color: #FFFFFF !important;
        padding: 7px 20px;
        border-radius: 50px;
        font-size: 0.92em;
        font-weight: 500;
        margin-top: 12px;
        box-shadow: 0 4px 14px rgba(158, 42, 71, 0.3);
    }

    /* Tarjetas de contador */
    .metric-card {
        background: #FFFFFF;
        border-radius: 18px;
        padding: 18px 10px;
        text-align: center;
        box-shadow: 0 6px 18px rgba(158, 42, 71, 0.09);
        border-bottom: 4px solid #D9536F;
    }
    .metric-num {
        font-family: 'Playfair Display', serif;
        font-size: 2.3em;
        font-weight: 700;
        color: #9E2A47 !important;
        line-height: 1.1;
    }
    .metric-label {
        font-size: 0.82em;
        color: #7A5C64 !important;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-top: 5px;
        font-weight: 600;
    }

    /* Tarjeta de mensaje aleatorio */
    .tarjeta-mensaje {
        background: #FFFFFF;
        padding: 28px;
        border-radius: 20px;
        border-left: 6px solid #D9536F;
        box-shadow: 0 8px 24px rgba(158, 42, 71, 0.1);
        font-family: 'Playfair Display', serif;
        font-style: italic;
        font-size: 1.3em;
        color: #4A2530 !important;
        text-align: center;
        margin: 18px 0;
    }

    /* Botón romántico */
    .stButton > button {
        background: linear-gradient(90deg, #C83E5B 0%, #9E2A47 100%) !important;
        color: #FFFFFF !important;
        border: none !important;
        border-radius: 50px !important;
        padding: 12px 28px !important;
        font-weight: 500 !important;
        font-size: 1em !important;
        box-shadow: 0 6px 16px rgba(158, 42, 71, 0.25) !important;
        transition: all 0.3s ease !important;
    }
    .stButton > button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 22px rgba(158, 42, 71, 0.38) !important;
    }

    /* Títulos de sección */
    .sec-title {
        font-family: 'Playfair Display', serif;
        color: #7D1E36 !important;
        font-size: 1.8em;
        margin-top: 10px;
        margin-bottom: 5px;
    }

    /* Carta estilizada */
    .carta-papel {
        background: #FFFFFF;
        padding: 35px 30px;
        border-radius: 20px;
        border: 1px solid #F2CFD7;
        box-shadow: 0 10px 28px rgba(158, 42, 71, 0.08);
        color: #3D1E26 !important;
        line-height: 1.85;
        font-size: 1.03em;
    }
    .carta-firma {
        font-family: 'Playfair Display', serif;
        font-size: 1.3em;
        color: #9E2A47 !important;
        margin-top: 20px;
        font-weight: 700;
    }
    </style>
""", unsafe_allow_html=True)

# --- FECHA DE INICIO ---
FECHA_INICIO = datetime(2026, 3, 14, 0, 0, 0)

RAZONES = [
    "“Desde aquel 14 de marzo en Huancayo, mis días tienen tu sonrisa como favorita.”",
    "“Me encanta cómo nuestras raíces de Pasco y Ayacucho terminaron encontrándose en el mismo lugar.”",
    "“Por tu fuerza, tu dulzura y esa forma tan única que tienes de iluminarlo todo.”",
    "“Porque cada conversación contigo se pasa volando y siempre me deja queriendo más.”",
    "“Por cada risa compartida y por hacer de cada momento a tu lado el mejor de mis días.”",
    "“Porque celebrar cada 14 a tu lado se ha vuelto mi fecha favorita del calendario.”"
]

# --- ENCABEZADO HERO ---
st.markdown("""
    <div class="hero-box">
        <div style="font-size: 2.3em; margin-bottom: 5px;">🌹✨</div>
        <h1 class="titulo-principal">Felices 8 Meses, Mi Amorcito <3</h1>
        <div class="badge-fecha">✨ Celebrando desde el 14 de Marzo ✨</div>
        <p style="color: #5C3D46; margin-top: 16px; font-size: 1em;">
            Un pequeño espacio creado especialmente para ti, para recordar dónde empezó nuestra historia y celebrar un mes más juntos.
        </p>
    </div>
""", unsafe_allow_html=True)

# --- 1. CONTADOR DE TIEMPO ---
ahora = datetime.now()
diferencia = relativedelta(ahora, FECHA_INICIO)
dias_totales = (ahora - FECHA_INICIO).days

st.markdown('<h2 class="sec-title">⏳ Nuestro tiempo juntos</h2>', unsafe_allow_html=True)
c1, c2, c3, c4 = st.columns(4)
with c1:
    st.markdown(f'<div class="metric-card"><div class="metric-num">{diferencia.years}</div><div class="metric-label">Años</div></div>', unsafe_allow_html=True)
with c2:
    st.markdown(f'<div class="metric-card"><div class="metric-num">{diferencia.months}</div><div class="metric-label">Meses</div></div>', unsafe_allow_html=True)
with c3:
    st.markdown(f'<div class="metric-card"><div class="metric-num">{diferencia.days}</div><div class="metric-label">Días</div></div>', unsafe_allow_html=True)
with c4:
    st.markdown(f'<div class="metric-card"><div class="metric-num">{dias_totales}</div><div class="metric-label">Total Días</div></div>', unsafe_allow_html=True)

st.write("")
st.divider()

# --- 2. VIDEO DEDICADO ---
st.markdown('<h2 class="sec-title">🎬 Nuestros momentos juntos</h2>', unsafe_allow_html=True)
st.markdown('<p style="color: #6E4E57; margin-bottom: 15px;">Dale play a este recuerdo hecho con todo mi cariño para ti.</p>', unsafe_allow_html=True)

if os.path.exists("video_kori.mp4"):
    st.video("video_kori.mp4")

st.divider()

# --- 3. CÁPSULA DE RAZONES ---
st.markdown('<h2 class="sec-title">💌 Cápsula de recuerdos y razones</h2>', unsafe_allow_html=True)

if "mensaje_actual" not in st.session_state:
    st.session_state.mensaje_actual = "“Presiona el botón para descubrir una razón por la que te quiero...”"

if st.button("✨ Descubrir un mensaje para ti", use_container_width=True):
    st.session_state.mensaje_actual = random.choice(RAZONES)
    st.balloons()

st.markdown(f'<div class="tarjeta-mensaje">{st.session_state.mensaje_actual}</div>', unsafe_allow_html=True)

st.divider()

# --- 4. MAPA DE NUESTRAS RAÍCES Y ENCUENTRO ---
st.markdown('<h2 class="sec-title">🗺️ Donde nuestros caminos se unieron</h2>', unsafe_allow_html=True)
st.markdown('<p style="color: #6E4E57; margin-bottom: 15px;">Haz clic en cada marcador para leer nuestra historia.</p>', unsafe_allow_html=True)

coords_pasco = [-10.6836, -76.2561]      # Pasco
coords_ayacucho = [-13.1588, -74.2239]   # Ayacucho
coords_huancayo = [-12.0651, -75.2049]   # Huancayo

mapa = folium.Map(location=[-11.9, -75.2], zoom_start=6, tiles="OpenStreetMap")

folium.Marker(
    location=coords_pasco,
    popup="<b>🏔️ Pasco</b><br>La tierra donde nací y de donde vengo, llevando siempre mis raíces conmigo.",
    tooltip="Pasco (Mis raíces)",
    icon=folium.Icon(color="blue", icon="home", prefix="fa")
).add_to(mapa)

folium.Marker(
    location=coords_ayacucho,
    popup="<b>🌸 Ayacucho</b><br>La tierra hermosa de donde vienes tú, Kori.",
    tooltip="Ayacucho (Tus raíces)",
    icon=folium.Icon(color="purple", icon="star", prefix="fa")
).add_to(mapa)

folium.Marker(
    location=coords_huancayo,
    popup="<b>❤️ Huancayo</b><br>Donde vivimos, nos conocimos aquel 14 de marzo y empezó nuestra historia.",
    tooltip="Huancayo (Nuestro encuentro - 14 de Marzo)",
    icon=folium.Icon(color="red", icon="heart", prefix="fa")
).add_to(mapa)

folium.PolyLine(
    locations=[coords_pasco, coords_huancayo],
    color="#9E2A47",
    weight=3,
    dash_array="8, 8"
).add_to(mapa)

folium.PolyLine(
    locations=[coords_ayacucho, coords_huancayo],
    color="#D9536F",
    weight=3,
    dash_array="8, 8"
).add_to(mapa)

st_folium(mapa, width=700, height=400)

st.divider()

# --- 5. CARTA COMPLETA ---
st.markdown('<h2 class="sec-title">📜 Una carta para ti</h2>', unsafe_allow_html=True)

st.markdown("""
    <div class="carta-papel">
        <p><strong>Querida Kori,</strong></p>
        <p>
            Hoy celebramos un mes más desde aquel <strong>14 de marzo</strong> en que nuestros caminos coincidieron en Huancayo. 
            A veces me detengo a pensar en lo bonito y curioso que es el destino: dos historias que empezaron en lugares distintos 
            la mía en <strong>Pasco</strong> y la tuya en <strong>Ayacucho</strong> terminaron encontrándose en el momento exacto 
            para empezar a escribir algo juntos.
        </p>
        <p>
            Desde entonces, cada día a tu lado se ha convertido en el mejor de mis días. Admiro muchísimo la persona que eres, 
            tu dedicación, la pasión que le pones a tus metas y esa manera tan tuya de llenar de alegría y calma cada momento 
            que compartimos. Contigo las horas se pasan volando, las risas siempre sobran y hasta los días más pesados se vuelven 
            ligeros con solo escucharte o verte sonreír.
        </p>
        <p>
            Quise regalarte este pequeño rincón hecho a mi manera, combinando lo que sé hacer con todo lo que siento por ti, 
            para que siempre tengas presente lo importante que eres en mi vida. Gracias por tu cariño, por tu paciencia, 
            por ser mi compañera y por hacer que cada 14 sea una razón para celebrar.
        </p>
        <p>
            Que este sea solo un capítulo más de todo lo bonito que nos espera por vivir. ¡Feliz mes, mi vida!
        </p>
        <div class="carta-firma">
            Con todo mi amor,<br>
            Roger ❤️
        </div>
    </div>
""", unsafe_allow_html=True)