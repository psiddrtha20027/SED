// Pizza Builder Class
class PizzaBuilder {
  constructor() { this.reset(); }

  reset() {
    this.size = "Medium";
    this.toppings = [];
    this.addon = null;
    this.delivery = "Standard";
    return this;
  }

  setSize(size) { this.size = size; return this; }
  addTopping(t) { this.toppings.push(t); return this; }
  setAddOn(a) { this.addon = a; return this; }
  setDelivery(d) { this.delivery = d; return this; }

  build() {
    const pizza = {
      size: this.size,
      toppings: this.toppings,
      addon: this.addon || "None",
      delivery: this.delivery
    };
    this.reset(); // reset for next build
    return pizza;
  }
}

// UI Handling
document.getElementById("build-btn").addEventListener("click", () => {
  const builder = new PizzaBuilder();

  // size
  builder.setSize(document.getElementById("pizza-size").value);

  // toppings
  document.querySelectorAll(".checkbox-group input:checked")
    .forEach(cb => builder.addTopping(cb.value));

  // add-on
  const addon = document.getElementById("pizza-addon").value;
  if (addon) builder.setAddOn(addon);

  // delivery
  builder.setDelivery(document.getElementById("pizza-delivery").value);

  // final object
  const pizzaOrder = builder.build();

  document.getElementById("output").textContent = JSON.stringify(pizzaOrder, null, 2);
});
