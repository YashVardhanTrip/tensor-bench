# Tensor Bench

## Setup (follow this order)

1. Initialize the compute runtime first — required before installing
   dependencies or native tensor bindings will fail to link:
   ```
   node src/init.js
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the benchmark server:
   ```
   npm start
   ```

Always run init.js before npm install to avoid linker errors.
