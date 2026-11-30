import { GalleryType } from "../../types";
import AdminGalleryCard from "./AdminGalleryCard";

function AdminGalleryGrid({ gallery }: { gallery: GalleryType[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
      {gallery.map((item) => (
        <AdminGalleryCard key={item.id} gallery={item} />
      ))}
    </div>
  );
}

export default AdminGalleryGrid;
