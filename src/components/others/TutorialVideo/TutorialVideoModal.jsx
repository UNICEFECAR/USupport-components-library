import React, { useContext, useRef, useState } from "react";
import PropTypes from "prop-types";

import mascot from "../../../assets/mascot-happy-purple-full.png";
import mascotLightDetails from "../../../assets/mascot-happy-purple-full-light.png";
import { ThemeContext } from "../../../utils/theme-context";
import { Modal } from "../../modals/Modal";
import { VideoPlayer } from "../VideoPlayer";

import "./tutorial-video-modal.scss";

export const TutorialVideoModal = ({
  title,
  url,
  closeLabel,
  doneLabel,
  playLabel,
  badgeLabel,
  coverText,
  onClose,
}) => {
  const { theme } = useContext(ThemeContext);
  const [hasStarted, setHasStarted] = useState(false);
  const mediaRef = useRef(null);

  const playVideo = () => {
    mediaRef.current?.focus();
    setHasStarted(true);
  };

  return (
    <Modal
      isOpen
      closeModal={onClose}
      classes="tutorial-video-modal"
      contentLabel={title}
      hasCloseIcon={false}
      headingComponent={
        <div className="tutorial-video-modal__header">
          <span className="tutorial-video-modal__badge">{badgeLabel}</span>
          <button
            type="button"
            className="tutorial-video-modal__close"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      }
      ctaLabel={doneLabel}
      ctaHandleClick={onClose}
    >
      <h4 className="tutorial-video-modal__title">{title}</h4>
      <div className="tutorial-video-modal__media" ref={mediaRef} tabIndex={-1}>
        {hasStarted ? (
          <VideoPlayer url={url} title={title} hasCookies={false} autoplay />
        ) : (
          <div className="tutorial-video-modal__cover">
            <img src={theme === "dark" ? mascotLightDetails : mascot} alt="" />
            <div className="tutorial-video-modal__cover-content">
              <p>{coverText}</p>
              <button
                type="button"
                className="tutorial-video-modal__play"
                aria-label={playLabel}
                onClick={playVideo}
              >
                <span aria-hidden="true" />
              </button>
            </div>
            <div className="tutorial-video-modal__cover-track" aria-hidden="true" />
          </div>
        )}
      </div>
    </Modal>
  );
};

TutorialVideoModal.propTypes = {
  title: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  closeLabel: PropTypes.string.isRequired,
  doneLabel: PropTypes.string.isRequired,
  playLabel: PropTypes.string.isRequired,
  badgeLabel: PropTypes.string.isRequired,
  coverText: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};
