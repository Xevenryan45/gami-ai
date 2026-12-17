import numpy as np

print("GAMI INTELLIGENCE LAB")
print("=====================\n")

# Training inputs
inputs = np.array([1, 2, 3])

# Correct answers (targets)
targets = np.array([2, 4, 6])

# Current model parameters
weight = 1.5
bias = 0.5

# Make predictions
predictions = inputs * weight + bias

# Calculate the errors
errors = predictions - targets

# Mean Squared Error (MSE)
loss = np.mean(errors ** 2)

print("Inputs:", inputs)
print("Correct answers:", targets)
print("Predictions:", predictions)
print("Errors:", errors)
print("Mean Squared Error:", loss)

print("\nExperiment completed!")
