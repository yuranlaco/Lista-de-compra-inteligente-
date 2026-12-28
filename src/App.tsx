import { useEffect, useMemo, useState } from "react";
import {
  Plus, ShoppingBasket, Trash2, Check, Search, Circle, ListChecks,
  Wallet, Package, Sparkles, ChevronDown, ShoppingCart, Pencil, X
} from "lucide-react";
import type { ShoppingItem, ShoppingList } from "./types";

const STORAGE_KEY = "lista-inteligente-v1";
const money = (n: number) => new Intl.NumberFormat("pt-MZ", {
  style: "currency", currency: "MZN", maximumFractionDigits: 2
}).format(n);

const starter: ShoppingList[] = [{
  id: "welcome",
  name: "Compras da semana",
  createdAt: new Date().toISOString(),
  items: [
    { id: "a1", name: "Arroz", category: "Mercearia", quantity: 2, unit: "kg", price: 85, done: false },
    { id: "a2", name: "Óleo alimentar", category: "Mercearia", quantity: 2, unit: "un.", price: 120, done: true },
    { id: "a3", name: "Leite", category: "Laticínios", quantity: 3, unit: "un.", price: 75, done: false },
    { id: "a4", name: "Tomate", category: "Frescos", quantity: 1, unit: "kg", price: 90, done: false }
  ]
}];

function readLists(): ShoppingList[] {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) as ShoppingList[] : starter;
  } catch {
    return starter;
  }
}

export default function App() {
  const [lists, setLists] = useState<ShoppingList[]>(readLists);
  const [activeId, setActiveId] = useState(lists[0]?.id ?? "");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "done">("all");
  const [newName, setNewName] = useState("");
  const [showNewList, setShowNewList] = useState(false);
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("un.");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Mercearia");
  const [editing, setEditing] = useState<string | null>(null);

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(lists)), [lists]);

  const active = lists.find((list) => list.id === activeId) ?? lists[0];
  const items = active?.items ?? [];
  const total = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const completed = items.filter((item) => item.done).length;
  const filtered = useMemo(() => items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || (filter === "done" ? item.done : !item.done);
    return matchesSearch && matchesFilter;
  }), [items, search, filter]);

  function updateItems(next: ShoppingItem[]) {
    if (!active) return;
    setLists((current) => current.map((list) => list.id === active.id ? { ...list, items: next } : list));
  }

  function addItem(event: React.FormEvent) {
    event.preventDefault();
    if (!itemName.trim() || !active) return;
    const next: ShoppingItem = {
      id: crypto.randomUUID(), name: itemName.trim(), category,
      quantity: Math.max(0.01, Number(quantity) || 1), unit,
      price: Math.max(0, Number(price) || 0), done: false
    };
    updateItems([next, ...items]);
    setItemName(""); setQuantity("1"); setPrice("");
  }

  function addList(event: React.FormEvent) {
    event.preventDefault();
    if (!newName.trim()) return;
    const next: ShoppingList = { id: crypto.randomUUID(), name: newName.trim(), createdAt: new Date().toISOString(), items: [] };
    setLists((current) => [...current, next]);
    setActiveId(next.id); setNewName(""); setShowNewList(false);
  }

  function toggleItem(id: string) {
    updateItems(items.map((item) => item.id === id ? { ...item, done: !item.done } : item));
  }

  function removeItem(id: string) {
    updateItems(items.filter((item) => item.id !== id));
  }

  function renameList() {
    const name = window.prompt("Novo nome da lista:", active?.name ?? "");
    if (name?.trim() && active) setLists((current) => current.map((list) => list.id === active.id ? { ...list, name: name.trim() } : list));
  }

  function deleteList() {
    if (!active || !window.confirm("Eliminar esta lista e todos os seus produtos?")) return;
    const remaining = lists.filter((list) => list.id !== active.id);
    setLists(remaining);
    setActiveId(remaining[0]?.id ?? "");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-icon"><ShoppingBasket size={22}/></span><span>lista<span className="brand-accent">+</span><small>INTELIGENTE</small></span></a>
        <div className="side-label">ESPAÇO DE TRABALHO</div>
        <button className="nav-link active"><ShoppingCart size={18}/> As minhas compras</button>
        <div className="side-heading"><span>AS MINHAS LISTAS</span><button className="icon-button" onClick={() => setShowNewList(true)} aria-label="Nova lista"><Plus size={17}/></button></div>
        <div className="list-nav">
          {lists.map((list) => <button key={list.id} className={list.id === active?.id ? "list-nav-item selected" : "list-nav-item"} onClick={() => setActiveId(list.id)}><span className="list-dot"/><span className="list-nav-name">{list.name}</span><span className="list-count">{list.items.length}</span></button>)}
          {lists.length === 0 && <p className="muted small">Ainda não tem listas.</p>}
        </div>
        <div className="sidebar-bottom"><div className="tip-card"><Sparkles size={18}/><strong>Compre melhor.</strong><p>Planeie antes de sair e mantenha as suas despesas sob controlo.</p></div><span className="version">VERSÃO 0.1 · MVP</span></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumb">As minhas compras <span>/</span> <strong>{active?.name ?? "Nova lista"}</strong></div><div className="profile"><span className="status-dot"/> <span>Modo demonstração</span><div className="avatar">U</div></div></header>
        <div className="page-wrap">
          <div className="welcome-row"><div><div className="eyebrow">O SEU PLANEADOR DE COMPRAS</div><h1>Faça compras com <em>inteligência.</em></h1><p className="subtitle">Organize a sua lista, acompanhe os preços e saiba quanto vai gastar.</p></div><button className="primary-button" onClick={() => setShowNewList(true)}><Plus size={18}/> Nova lista</button></div>

          {showNewList && <form className="new-list-panel" onSubmit={addList}><div><strong>Criar nova lista</strong><span className="muted small">Dê um nome à sua próxima compra.</span></div><input autoFocus value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Ex.: Compras do mês" required/><button className="primary-button compact" type="submit">Criar lista</button><button type="button" className="icon-button" onClick={() => setShowNewList(false)} aria-label="Fechar"><X size={18}/></button></form>}

          <section className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Total estimado</span><span className="stat-icon green"><Wallet size={18}/></span></div><strong>{money(total)}</strong><small>Valor de todos os produtos</small></div>
            <div className="stat-card"><div className="stat-top"><span>Produtos na lista</span><span className="stat-icon blue"><Package size={18}/></span></div><strong>{items.length}</strong><small>Itens adicionados</small></div>
            <div className="stat-card"><div className="stat-top"><span>Já comprados</span><span className="stat-icon orange"><ListChecks size={18}/></span></div><strong>{completed}<small className="of-total"> / {items.length}</small></strong><small>{items.length ? Math.round(completed / items.length * 100) : 0}% da lista concluída</small></div>
          </section>

          <section className="shopping-panel">
            <div className="panel-heading"><div><div className="eyebrow">LISTA DE COMPRAS</div><h2>{active?.name ?? "Comece uma lista"}</h2><p>{items.length} {items.length === 1 ? "produto" : "produtos"} · {completed} concluídos</p></div>{active && <div className="list-actions"><button className="icon-button" title="Renomear lista" onClick={renameList}><Pencil size={17}/></button><button className="icon-button danger-hover" title="Eliminar lista" onClick={deleteList}><Trash2 size={17}/></button></div>}</div>

            <form className="add-form" onSubmit={addItem}>
              <div className="field product-field"><label>PRODUTO</label><input value={itemName} onChange={(e) => setItemName(e.target.value)} placeholder="O que precisa de comprar?" required disabled={!active}/></div>
              <div className="field quantity-field"><label>QUANTIDADE</label><div className="input-with-unit"><input type="number" min="0.01" step="0.01" value={quantity} onChange={(e) => setQuantity(e.target.value)} disabled={!active}/><select value={unit} onChange={(e) => setUnit(e.target.value)}><option>un.</option><option>kg</option><option>g</option><option>L</option><option>ml</option><option>pacote</option></select></div></div>
              <div className="field price-field"><label>PREÇO UNIT. (MT)</label><input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0,00" disabled={!active}/></div>
              <div className="field category-field"><label>CATEGORIA</label><select value={category} onChange={(e) => setCategory(e.target.value)}><option>Mercearia</option><option>Frescos</option><option>Laticínios</option><option>Bebidas</option><option>Higiene</option><option>Limpeza</option><option>Outros</option></select></div>
              <button className="add-button" type="submit" disabled={!active}><Plus size={18}/><span>Adicionar</span></button>
            </form>

            <div className="toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar produto..."/></div><div className="filter-tabs"><button className={filter === "all" ? "chosen" : ""} onClick={() => setFilter("all")}>Todos</button><button className={filter === "pending" ? "chosen" : ""} onClick={() => setFilter("pending")}>Por comprar</button><button className={filter === "done" ? "chosen" : ""} onClick={() => setFilter("done")}>Comprados</button></div></div>

            <div className="items-list">
              {filtered.map((item) => <div className={item.done ? "item-row is-done" : "item-row"} key={item.id}><button className="check-button" onClick={() => toggleItem(item.id)} aria-label={item.done ? "Marcar por comprar" : "Marcar como comprado"}>{item.done ? <span className="checked"><Check size={14}/></span> : <Circle size={20}/>}</button><div className="item-main"><strong>{item.name}</strong><span>{item.category} · {item.quantity} {item.unit} × {money(item.price)}</span></div><div className="item-total">{money(item.quantity * item.price)}</div><button className="icon-button remove-button" onClick={() => removeItem(item.id)} aria-label="Remover produto"><Trash2 size={16}/></button></div>)}
              {filtered.length === 0 && <div className="empty-state"><ShoppingBasket size={30}/><strong>{items.length ? "Nenhum produto encontrado" : "A sua lista está vazia"}</strong><span>{items.length ? "Experimente alterar a pesquisa ou o filtro." : "Adicione o primeiro produto usando o formulário acima."}</span></div>}
            </div>
            <div className="panel-footer"><span><span className="status-dot"/> Os seus dados são guardados neste dispositivo</span><strong>Total da lista <b>{money(total)}</b></strong></div>
          </section>
          <footer className="footer-note">Feito para simplificar as suas compras. <span>Mais controlo, menos desperdício.</span></footer>
        </div>
      </main>
    </div>
  );
}
