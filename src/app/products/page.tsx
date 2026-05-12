"use client";

import { useState } from "react";
import {
  Search,
  Edit3,
  Save,
  X,
  Tag,
  Star,
  DollarSign,
  Check,
} from "lucide-react";

const initialProducts = [
  { id: "courage-is-calling", title: "Courage Is Calling", author: "Ryan Holiday", price: 2000, salePrice: 0, category: "Philosophy", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "stillness-is-the-key", title: "Stillness Is the Key", author: "Ryan Holiday", price: 1750, salePrice: 0, category: "Philosophy", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "the-daily-stoic", title: "The Daily Stoic", author: "Ryan Holiday", price: 1750, salePrice: 0, category: "Philosophy", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "dotcom-secrets", title: "Dotcom Secrets", author: "Russell Brunson", price: 2000, salePrice: 0, category: "Business", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-art-of-laziness", title: "The Art of Laziness", author: "Library Mindset", price: 2000, salePrice: 0, category: "Productivity", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "essentialism", title: "Essentialism", author: "Greg McKeown", price: 1850, salePrice: 0, category: "Productivity", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "salt-to-the-sea", title: "Salt to the Sea", author: "Ruta Sepetys", price: 1750, salePrice: 0, category: "Historical Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-sun-is-also-a-star", title: "The Sun Is Also a Star", author: "Nicola Yoon", price: 1050, salePrice: 0, category: "Romance", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "everything-everything", title: "Everything, Everything", author: "Nicola Yoon", price: 1050, salePrice: 0, category: "Romance", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-covenant-of-water", title: "The Covenant of Water", author: "Abraham Verghese", price: 1850, salePrice: 0, category: "Fiction", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "all-the-light-we-cannot-see", title: "All the Light We Cannot See", author: "Anthony Doerr", price: 1750, salePrice: 0, category: "Historical Fiction", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "people-we-meet-on-vacation", title: "People We Meet on Vacation", author: "Emily Henry", price: 1850, salePrice: 0, category: "Romance", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "the-shepherd-king", title: "The Shepherd King Series", author: "Rachel Gillig", price: 3400, salePrice: 0, category: "Fantasy", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "funny-story", title: "Funny Story", author: "Emily Henry", price: 1850, salePrice: 0, category: "Romance", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "book-lovers", title: "Book Lovers", author: "Emily Henry", price: 1850, salePrice: 0, category: "Romance", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "beach-read", title: "Beach Read", author: "Emily Henry", price: 1850, salePrice: 0, category: "Romance", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "the-shock-doctrine", title: "The Shock Doctrine", author: "Naomi Klein", price: 2000, salePrice: 0, category: "Political Economy", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-brothers-karamazov", title: "The Brothers Karamazov", author: "Fyodor Dostoevsky", price: 1750, salePrice: 0, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "three-women", title: "Three Women", author: "Lisa Taddeo", price: 1250, salePrice: 0, category: "Non-Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "oscar-wao", title: "The Brief Wondrous Life of Oscar Wao", author: "Junot Díaz", price: 900, salePrice: 0, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-nightingale", title: "The Nightingale", author: "Kristin Hannah", price: 1850, salePrice: 0, category: "Historical Fiction", inStock: true, isBestseller: true, isNew: false, isSale: false },
  { id: "the-wedding-people", title: "The Wedding People", author: "Alison Espach", price: 1650, salePrice: 0, category: "Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "someday-someday-maybe", title: "Someday, Someday, Maybe", author: "Lauren Graham", price: 1050, salePrice: 0, category: "Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "in-the-garden-of-beasts", title: "In the Garden of Beasts", author: "Erik Larson", price: 1750, salePrice: 0, category: "History", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "better-than-the-movies", title: "Better Than the Movies", author: "Lynn Painter", price: 1050, salePrice: 0, category: "Romance", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "my-fault", title: "My Fault", author: "Mercedes Ron", price: 1250, salePrice: 1050, category: "Romance", inStock: false, isBestseller: false, isNew: false, isSale: true },
  { id: "brutal-prince", title: "Brutal Prince", author: "Sophie Lark", price: 1450, salePrice: 0, category: "Romance", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-city-and-its-uncertain-walls", title: "The City and Its Uncertain Walls", author: "Haruki Murakami", price: 1850, salePrice: 0, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "brave-new-world", title: "Brave New World", author: "Aldous Huxley", price: 1050, salePrice: 0, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "kairos", title: "Kairos", author: "Jenny Erpenbeck", price: 1450, salePrice: 0, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "pandora", title: "Pandora", author: "Anne Rice", price: 1250, salePrice: 0, category: "Fantasy", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-yellow-bird-sings", title: "The Yellow Bird Sings", author: "Jennifer Rosner", price: 1050, salePrice: 0, category: "Historical Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-devil-wears-prada", title: "The Devil Wears Prada", author: "Lauren Weisberger", price: 1250, salePrice: 0, category: "Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-glassmaker", title: "The Glassmaker", author: "Tracy Chevalier", price: 1650, salePrice: 0, category: "Historical Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-powerless-trilogy", title: "The Powerless Trilogy", author: "Lauren Roberts", price: 3200, salePrice: 0, category: "Fantasy", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-iliad", title: "The Iliad", author: "Homer", price: 1450, salePrice: 0, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "crime-and-punishment", title: "Crime and Punishment", author: "Fyodor Dostoevsky", price: 1450, salePrice: 0, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "chestnut-springs-series", title: "Chestnut Springs Series", author: "Elsie Silver", price: 3400, salePrice: 2800, category: "Romance", inStock: true, isBestseller: false, isNew: false, isSale: true },
  { id: "shadow-and-bone-trilogy", title: "The Shadow and Bone Trilogy", author: "Leigh Bardugo", price: 3200, salePrice: 0, category: "Fantasy", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "a-thousand-boy-kisses", title: "A Thousand Boy Kisses", author: "Tillie Cole", price: 1050, salePrice: 0, category: "Romance", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "lost-dreams-in-paris", title: "Lost Dreams in Paris", author: "Fiona Valpy", price: 1250, salePrice: 0, category: "Historical Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-song-of-achilles", title: "The Song of Achilles", author: "Madeline Miller", price: 1450, salePrice: 0, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: true, isSale: false },
  { id: "the-housemaid-is-watching", title: "The Housemaid Is Watching", author: "Freida McFadden", price: 1700, salePrice: 0, category: "Thriller", inStock: true, isBestseller: false, isNew: true, isSale: false },
  { id: "the-housemaids-secret", title: "The Housemaid's Secret", author: "Freida McFadden", price: 1450, salePrice: 0, category: "Thriller", inStock: true, isBestseller: false, isNew: true, isSale: false },
  { id: "the-housemaid", title: "The Housemaid", author: "Freida McFadden", price: 1250, salePrice: 0, category: "Thriller", inStock: true, isBestseller: false, isNew: true, isSale: false },
  { id: "wonder-boxed-set", title: "Wonder: 365 Days Boxed Set", author: "R.J. Palacio", price: 2200, salePrice: 0, category: "Fiction", inStock: true, isBestseller: false, isNew: true, isSale: false },
  { id: "365-days-of-wonder", title: "365 Days of Wonder", author: "R.J. Palacio", price: 1250, salePrice: 0, category: "Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "wonder", title: "Wonder", author: "R.J. Palacio", price: 1050, salePrice: 0, category: "Fiction", inStock: true, isBestseller: false, isNew: true, isSale: false },
  { id: "notes-on-your-sudden-disappearance", title: "Notes on Your Sudden Disappearance", author: "Alison Espach", price: 700, salePrice: 0, category: "Fiction", inStock: true, isBestseller: false, isNew: true, isSale: false },
  { id: "ghosts", title: "Ghosts", author: "Dolly Alderton", price: 900, salePrice: 0, category: "Fiction", inStock: true, isBestseller: false, isNew: true, isSale: false },
  { id: "anna-karenina", title: "Anna Karenina", author: "Leo Tolstoy", price: 1750, salePrice: 1450, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: false, isSale: true },
  { id: "life-of-pi", title: "Life of Pi", author: "Yann Martel", price: 1250, salePrice: 0, category: "Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "kafka-on-the-shore", title: "Kafka on the Shore", author: "Haruki Murakami", price: 800, salePrice: 0, category: "Literary Fiction", inStock: true, isBestseller: false, isNew: false, isSale: false },
  { id: "the-boyfriend", title: "The Boyfriend", author: "Michelle Frances", price: 1050, salePrice: 900, category: "Thriller", inStock: true, isBestseller: false, isNew: false, isSale: true },
];

interface EditingProduct {
  id: string;
  price: number;
  salePrice: number;
  inStock: boolean;
  isBestseller: boolean;
  isNew: boolean;
  isSale: boolean;
}

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [editData, setEditData] = useState<EditingProduct | null>(null);
  const [saved, setSaved] = useState(false);

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.author.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const startEdit = (product: typeof initialProducts[0]) => {
    setEditing(product.id);
    setEditData({
      id: product.id,
      price: product.price,
      salePrice: product.salePrice,
      inStock: product.inStock,
      isBestseller: product.isBestseller,
      isNew: product.isNew,
      isSale: product.isSale,
    });
  };

  const saveEdit = () => {
    if (!editData) return;
    setProducts((prev) =>
      prev.map((p) =>
        p.id === editData.id
          ? {
              ...p,
              price: editData.price,
              salePrice: editData.salePrice,
              inStock: editData.inStock,
              isBestseller: editData.isBestseller,
              isNew: editData.isNew,
              isSale: editData.isSale,
            }
          : p
      )
    );
    setEditing(null);
    setEditData(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground">
            Manage prices, sale prices, and stock for {products.length} books
          </p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-xl text-sm">
            <Check size={16} /> Saved
          </div>
        )}
      </div>

      <div className="relative mb-6">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-card rounded-xl border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-rose"
        />
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                  Book
                </th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                  Category
                </th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                  Price (Br)
                </th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                  Sale (Br)
                </th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                  Flags
                </th>
                <th className="text-right py-3 px-4 text-muted-foreground font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-foreground">
                        {product.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {product.author}
                      </p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {product.category}
                  </td>
                  <td className="py-3 px-4">
                    {editing === product.id ? (
                      <input
                        type="number"
                        value={editData?.price || 0}
                        onChange={(e) =>
                          setEditData((d) =>
                            d ? { ...d, price: Number(e.target.value) } : d
                          )
                        }
                        className="w-20 px-2 py-1 bg-muted rounded text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-rose"
                      />
                    ) : (
                      <span className="text-foreground font-medium">
                        {product.price.toLocaleString()}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {editing === product.id ? (
                      <input
                        type="number"
                        value={editData?.salePrice || 0}
                        onChange={(e) =>
                          setEditData((d) =>
                            d
                              ? { ...d, salePrice: Number(e.target.value) }
                              : d
                          )
                        }
                        className="w-20 px-2 py-1 bg-muted rounded text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-rose"
                        placeholder="0"
                      />
                    ) : product.salePrice ? (
                      <span className="text-rose-dark font-medium">
                        {product.salePrice.toLocaleString()}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {editing === product.id ? (
                      <button
                        onClick={() =>
                          setEditData((d) =>
                            d ? { ...d, inStock: !d.inStock } : d
                          )
                        }
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          editData?.inStock
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                        }`}
                      >
                        {editData?.inStock ? "In Stock" : "Sold Out"}
                      </button>
                    ) : (
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          product.inStock
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                        }`}
                      >
                        {product.inStock ? "In Stock" : "Sold Out"}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {editing === product.id ? (
                      <div className="flex gap-1 flex-wrap">
                        {(["isBestseller", "isNew", "isSale"] as const).map((flag) => (
                          <button
                            key={flag}
                            onClick={() =>
                              setEditData((d) =>
                                d ? { ...d, [flag]: !d[flag] } : d
                              )
                            }
                            className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                              editData?.[flag]
                                ? "bg-rose text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {flag.replace("is", "")}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex gap-1 flex-wrap">
                        {product.isBestseller && (
                          <span className="px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 rounded text-[10px] font-medium">
                            Best
                          </span>
                        )}
                        {product.isNew && (
                          <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded text-[10px] font-medium">
                            New
                          </span>
                        )}
                        {product.isSale && (
                          <span className="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 rounded text-[10px] font-medium">
                            Sale
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    {editing === product.id ? (
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={saveEdit}
                          className="p-2 bg-success/10 hover:bg-success/20 text-success rounded-lg transition-colors"
                        >
                          <Save size={14} />
                        </button>
                        <button
                          onClick={() => {
                            setEditing(null);
                            setEditData(null);
                          }}
                          className="p-2 bg-danger/10 hover:bg-danger/20 text-danger rounded-lg transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => startEdit(product)}
                        className="p-2 bg-muted hover:bg-rose/10 rounded-lg transition-colors"
                      >
                        <Edit3 size={14} className="text-foreground" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
