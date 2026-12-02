import { describe, expect, it } from "vitest";
import { extractVideo } from "@/lib/video";

describe("videos del archivo de la emisora", () => {
  it("reconoce una inserción de YouTube y conserva solo su identificador", () => {
    expect(extractVideo('<iframe src="https://www.youtube.com/embed/Zr13y4PNRFs?feature=oembed"></iframe>')).toEqual({ kind: "youtube", url: "https://www.youtube-nocookie.com/embed/Zr13y4PNRFs" });
  });
  it("reconoce archivos de video de la emisora", () => {
    expect(extractVideo('<video><source src="https://www.holaestereo.com/wp-content/uploads/2025/09/video.mp4?_=1"></video>')).toEqual({ kind: "file", url: "https://www.holaestereo.com/wp-content/uploads/2025/09/video.mp4?_=1" });
  });
  it("rechaza iframes y archivos de sitios desconocidos", () => {
    expect(extractVideo('<iframe src="https://youtube.com.ejemplo.test/embed/Zr13y4PNRFs"></iframe><video src="https://ejemplo.test/video.mp4"></video>')).toBeNull();
  });
});

describe("videos migrados", () => {
  it("reconoce archivos locales en /media", () => {
    expect(extractVideo('<video><source src="/media/2025/09/video.mp4"></video>')).toEqual({ kind: "file", url: "/media/2025/09/video.mp4" });
  });
});
