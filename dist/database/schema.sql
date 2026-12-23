CREATE TABLE IF NOT EXISTS users (
  id               INT GENERATED ALWAYS AS IDENTITY,
  name             VARCHAR(150)           NOT NULL,
  email            VARCHAR(255)           NOT NULL,
  password_hash    VARCHAR(255)           NOT NULL,
  role             VARCHAR(100)           NOT NULL DEFAULT 'customer',
  created_at       TIMESTAMPTZ            NOT NULL DEFAULT NOW(),

  CONSTRAINT pk_users PRIMARY KEY (id),
  CONSTRAINT uq_users_email UNIQUE (email),
  CONSTRAINT ck_users_role CHECK (role IN ('customer', 'admin'))
);

CREATE TABLE IF NOT EXISTS products (
  id               INT GENERATED ALWAYS AS IDENTITY,
  name             VARCHAR(255)           NOT NULL,
  description      TEXT,
  price            NUMERIC(10, 2)         NOT NULL,
  stock            INT                    NOT NULL,
  created_at       TIMESTAMPTZ            NOT NULL DEFAULT NOW(),

  CONSTRAINT pk_products PRIMARY KEY (id),
  CONSTRAINT ck_products_price CHECK (price >= 0),
  CONSTRAINT ck_products_stock CHECK (stock >= 0)
);

CREATE TABLE IF NOT EXISTS cart_items (
  id               INT GENERATED ALWAYS AS IDENTITY,
  user_id          INT                    NOT NULL,
  product_id       INT                    NOT NULL,
  quantity         INT                    NOT NULL,

  CONSTRAINT pk_cart_items PRIMARY KEY(id),
  CONSTRAINT fk_cart_items_users FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT fk_cart_items_products FOREIGN KEY (product_id) REFERENCES products(id),
  CONSTRAINT uq_cart_items_user_id_product_id UNIQUE (user_id, product_id),
  CONSTRAINT ck_cart_items_quantity CHECK (quantity > 0)
);

CREATE TABLE IF NOT EXISTS orders (
  id               INT GENERATED ALWAYS AS IDENTITY,
  user_id          INT                    NOT NULL,
  total_price      NUMERIC(10, 2)         NOT NULL,
  status           VARCHAR(250)           NOT NULL DEFAULT 'pending',
  created_at       TIMESTAMPTZ            NOT NULL DEFAULT NOW(),

  CONSTRAINT pk_orders PRIMARY KEY(id),
  CONSTRAINT fk_orders_users FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT ck_orders_total_price CHECK (total_price >= 0),
  CONSTRAINT ck_orders_status CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled'))
);

CREATE TABLE IF NOT EXISTS order_items (
  id               INT GENERATED ALWAYS AS IDENTITY,
  order_id         INT                    NOT NULL,
  product_id       INT                    NOT NULL,
  quantity         INT                    NOT NULL,
  product_name     VARCHAR(255)           NOT NULL,
  unit_price       NUMERIC(10, 2)         NOT NULL,

  CONSTRAINT pk_order_items PRIMARY KEY (id),
  CONSTRAINT fk_order_items_orders FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_order_items_products FOREIGN KEY (product_id) REFERENCES products(id),
  CONSTRAINT ck_order_items_quantity CHECK (quantity > 0),
  CONSTRAINT ck_order_items_unit_price CHECK (unit_price >= 0),
  CONSTRAINT uq_order_items_order_id_product_id UNIQUE (order_id, product_id)
);