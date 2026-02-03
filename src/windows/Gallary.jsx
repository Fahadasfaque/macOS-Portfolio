import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import { Search } from "lucide-react";
import {
  photosLinks,
  gallery,
  // people,
  certificates,
  Activities,
} from "#constants";
import { useState } from "react";
import clsx from "clsx";
import useWindowStore from "#store/Window";
const Gallary = () => {
  const [activeTab, setActiveTab] = useState("Photos");
  const { openWindow } = useWindowStore();

  const openItem = (item) => {
    openWindow(`imgfile`, item);
  };
  return (
    <>
      <div data-hide-cursor="true">
        <div id="window-header">
          <WindowControls target="photos" />
          <Search className="icon ml-auto" />
        </div>

        <div className="bg-white flex h-full">
          {/* Sidebar */}
          <div className="sidebar">
            <h2>Gallary</h2>
            <ul>
              {photosLinks.map(({ id, icon, title }) => (
                <li
                  key={id}
                  onClick={() => setActiveTab(title)}
                  className={clsx(
                    activeTab === title
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-700 hover:bg-gray-200",
                  )}
                >
                  <img src={icon} alt={title} />
                  <p>{title}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Content Area */}
          <div className="gallery">
            {/* Library Tab - Active by default */}
            {activeTab === "Photos" && (
              <ul>
                {gallery.map(({ id, img }) => (
                  <li
                    key={id}
                    onClick={() =>
                      openItem({ imageUrl: img, name: `${img.split('/').pop().split('?')[0]}` })
                    }
                  >
                    <img src={img} alt={`Gallery item ${id}`} className="cursor-pointer"/>
                  </li>
                ))}
              </ul>
            )}

            {/* ============================================ */}
            {/* TODO: Implement other tabs below this line  */}
            {/* ============================================ */}

            {/* Activities Tab - To be implemented */}
            {activeTab === "Activities" && (
              <ul>
                {Activities.map(({ id, img }) => (
                  <li
                    className="cursor-pointer"
                    key={id}
                    onClick={() =>
                      openItem({ imageUrl: img, name: `${img.split('/').pop().split('?')[0]}` })
                    }
                  >
                    <img src={img} alt={`Gallery item ${id}`} />
                  </li>
                ))}
              </ul>
            )}

            {/* Certificates Tab - To be implemented */}
            {activeTab === "Certificates" && (
              <ul className="grid-cols-3 cursor-pointer">
                {certificates.map(({ id, img }) => (
                  <li
                    key={id}
                    onClick={() =>
                      openItem({ imageUrl: img, name: `${img.split('/').pop().split('.')[0]}` })
                    }
                  >
                    <img
                      src={img}
                      alt={`Gallery item ${id}`}
                      className="border-2 border-[#cbd4e1]"
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

const GallaryWindow = WindowWrapper(Gallary, "photos");

export default GallaryWindow;
