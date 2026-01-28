import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 

function TheBirthdayLetter() {
    const navigate = useNavigate();
    const [popupImage, setPopupImage] = useState(null);

    const openPopup = (imageSrc) => {
        setPopupImage(imageSrc);
    };

    const closePopup = () => {
        setPopupImage(null);
    };

    return (
        <div className="app">
            <div className="paper">
                <div className="letter">
                    <p>OSTAM MERHABAAAAAAAAA BASLİYOZZ😝</p>
                    <p>
                        CANİM ASKİM NAZOSUM BİRTANEMMM HERSEYİMM PAPATYAM SENİ COK SEVİYORUM İYİKİ DOGDUN
                        İYİKİ TANISTIK SENLE TANISMAM BU YASİMA KADAR BASIMA GELEN EN GUZEL SEYDİ VALLAHA
                        ASLA SENİNLE KÜSMEK İSTEMİYORUM HER ZAMAN BİRLİKTE KALALİM İSTİYOM SENİ COK SEVİ-
                        RUM NİCE MUTLU YASLARA DOGUM GUNUN KUTLU 🌼🌻OLSUNNNNNNNNNNNNNNNNNNNNNNNNNN🌷🌹
                        </p>
                    <p style={{ textAlign: "right" }}></p>
                    <p style={{ textAlign: "right" }}>mete</p>
                </div>
            </div>

            <div className="title">
                <p>ostam nasil buldun</p>
            </div>
            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/thanks-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">bayildimm</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/sorry-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">kotu</span>
                </button>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/happy-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">tesekkurler</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/sad-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">bidaha yapma</span>
                </button>
            </div>

            <button className="btn" onClick={() => navigate("/")}>
                Bitti!!
            </button>

            {popupImage && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                        <img src={popupImage} alt="Popup" className="popup-image" />
                        <button className="close-btn" onClick={closePopup}>X</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TheBirthdayLetter;
