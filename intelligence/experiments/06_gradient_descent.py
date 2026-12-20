import numpy as np

print("GAMI INTELLIGENCE LAB")
print("=====================\n")

# 1. Training data
inputs = np.array([1, 2, 3], dtype=float)
targets = np.array([2, 4, 6], dtype=float)

# 2. Initial model parameters
weight = 0.0
bias = 0.0

# 3. Learning rate
learning_rate = 0.05

# 4. Training iterations
epochs = 1000

# 5. Train the model
for epoch in range(epochs):

    # Make predictions
    predictions = weight * inputs + bias

    # Calculate errors
    errors = predictions - targets

    # Calculate Mean Squared Error
    loss = np.mean(errors ** 2)

    # Calculate gradients
    weight_gradient = (2 / len(inputs)) * np.sum(
        inputs * errors
    )

    bias_gradient = (2 / len(inputs)) * np.sum(errors)

    # Update parameters
    weight -= learning_rate * weight_gradient
    bias -= learning_rate * bias_gradient

    # Display progress
    if epoch % 100 == 0:
        print(
            f"Epoch {epoch}: "
            f"Loss = {loss:.6f}, "
            f"Weight = {weight:.4f}, "
            f"Bias = {bias:.4f}"
        )

# 6. Final results
final_predictions = weight * inputs + bias

print("\nTRAINING COMPLETED")
print("==================")
print("Final weight:", round(weight, 4))
print("Final bias:", round(bias, 4))
print("Final predictions:", np.round(final_predictions, 4))
print("Correct answers:", targets)
print("Final loss:", np.mean((final_predictions - targets) ** 2))