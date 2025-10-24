import { Component, OnInit, inject, signal, Injectable, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { FlatTreeControl, TreeControl, CdkTree, CdkTreeModule } from '@angular/cdk/tree';
import { MatButtonModule } from '@angular/material/button';
import { CollectionViewer, SelectionChange, DataSource, ArrayDataSource } from '@angular/cdk/collections';
import { BehaviorSubject, Observable, merge } from 'rxjs';
import { NestedTreeComponent } from "./nested-tree/nested-tree.component";
import { TreeComponent } from "./tree/tree.component";

interface FoodNode {
  name: string;
  children?: FoodNode[];
}

const TREE_DATA: FoodNode[] = [
  {
    name: 'Fruit',
    children: [{name: 'Apple'}, {name: 'Banana'}, {name: 'Fruit loops'}],
  },
  {
    name: 'Vegetables',
    children: [
      {
        name: 'Green',
        children: [{name: 'Broccoli'}, {name: 'Brussels sprouts'}],
      },
      {
        name: 'Orange',
        children: [{name: 'Pumpkins'}, {name: 'Carrots'}],
      },
    ],
  },
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatTreeModule, MatIconModule, MatButtonModule, NestedTreeComponent, TreeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'mat-tree-example';
  @ViewChild(CdkTree) tree!: CdkTree<FoodNode>;
  dataSource = new ArrayDataSource(TREE_DATA);
  hasChild = (_: number, node: FoodNode) => !!node.children && node.children.length > 0;
  childrenAccessor = (node: FoodNode) => node.children ?? [];


}
