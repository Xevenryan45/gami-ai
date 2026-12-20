import numpy as np

print("GAMI INTELLIGENCE LAB")
print("=====================")

# 1. Training data
# Each row contains two input values.
inputs = np.array([
    [0.0, 0.0],
    [0.0, 1.0],
    [1.0, 0.0],
    [1.0, 1.0]
])

# Our target is the sum of the two inputs.
targets = np.array([
    [0.0],
    [1.0],
    [1.0],
    [2.0]
])

# 2. Initialize weights and biases
rng = np.random.default_rng(42)

# Input layer -> hidden layer
weights_1 = rng.normal(0, 0.5, (2, 2))
bias_1 = np.zeros((1, 2))

# Hidden layer -> output layer
weights_2 = rng.normal(0, 0.5, (2, 1))
bias_2 = np.zeros((1, 1))

learning_rate = 0.1
epochs = 5000
number_of_samples = len(inputs)

# 3. Training loop
for epoch in range(epochs):

    # FORWARD PROPAGATION

    # Input -> hidden layer
    hidden_input = inputs @ weights_1 + bias_1
    hidden_output = np.tanh(hidden_input)

    # Hidden layer -> output layer
    output = hidden_output @ weights_2 + bias_2

    # Calculate loss
    errors = output - targets
    loss = np.mean(errors ** 2)

    # BACKPROPAGATION

    # Output layer gradients
    output_gradient = (2 / number_of_samples) * errors

    weights_2_gradient = hidden_output.T @ output_gradient
    bias_2_gradient = np.sum(
        output_gradient, axis=0, keepdims=True
    )

    # Pass gradients backwards into hidden layer
    hidden_gradient = output_gradient @ weights_2.T

    # Derivative of tanh
    hidden_input_gradient = (
        hidden_gradient * (1 - hidden_output ** 2)
    )

    weights_1_gradient = inputs.T @ hidden_input_gradient
    bias_1_gradient = np.sum(
        hidden_input_gradient, axis=0, keepdims=True
    )

    # GRADIENT DESCENT: update parameters
    weights_2 -= learning_rate * weights_2_gradient
    bias_2 -= learning_rate * bias_2_gradient

    weights_1 -= learning_rate * weights_1_gradient
    bias_1 -= learning_rate * bias_1_gradient

    # Display training progress
    if epoch % 1000 == 0:
        print(f"Epoch {epoch}: Loss = {loss:.6f}")


# 4. Test the trained network
hidden_output = np.tanh(inputs @ weights_1 + bias_1)
predictions = hidden_output @ weights_2 + bias_2

print("\nTRAINING COMPLETE")
print("=================")

print("\nExpected values:")
print(targets.flatten())

print("\nNetwork predictions:")
print(np.round(predictions.flatten(), 4))

print("\nFinal loss:")
print(loss)
